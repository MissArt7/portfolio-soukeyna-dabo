import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type {
  Apparence,
  Competence,
  Experience,
  Formation,
  LienSocial,
  Message,
  Profil,
  Projet,
  Realisation,
  Seo,
} from "@/types/database";

export interface AdminDashboardStats {
  projetsCount: number;
  competencesCount: number;
  experiencesCount: number;
  formationsCount: number;
  realisationsCount: number;
  messagesCount: number;
  messagesNonLusCount: number;
}

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
  if (!isSupabaseConfigured()) {
    return {
      projetsCount: 0,
      competencesCount: 0,
      experiencesCount: 0,
      formationsCount: 0,
      realisationsCount: 0,
      messagesCount: 0,
      messagesNonLusCount: 0,
    };
  }

  const supabase = await createClient();

  const [
    projetsRes,
    competencesRes,
    experiencesRes,
    formationsRes,
    realisationsRes,
    messagesRes,
    messagesNonLusRes,
  ] = await Promise.all([
    supabase.from("projets").select("*", { count: "exact", head: true }),
    supabase.from("competences").select("*", { count: "exact", head: true }),
    supabase.from("experiences").select("*", { count: "exact", head: true }),
    supabase.from("formations").select("*", { count: "exact", head: true }),
    supabase.from("realisations").select("*", { count: "exact", head: true }),
    supabase.from("messages").select("*", { count: "exact", head: true }),
    supabase
      .from("messages")
      .select("*", { count: "exact", head: true })
      .eq("est_lu", false),
  ]);

  return {
    projetsCount: projetsRes.count ?? 0,
    competencesCount: competencesRes.count ?? 0,
    experiencesCount: experiencesRes.count ?? 0,
    formationsCount: formationsRes.count ?? 0,
    realisationsCount: realisationsRes.count ?? 0,
    messagesCount: messagesRes.count ?? 0,
    messagesNonLusCount: messagesNonLusRes.count ?? 0,
  };
}

export async function getAdminProfil(): Promise<Profil | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("profil")
    .select("*")
    .maybeSingle();

  return (data as Profil | null) ?? null;
}

export async function getAdminCompetences(): Promise<Competence[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("competences")
    .select("*")
    .order("ordre", { ascending: true })
    .order("created_at", { ascending: true });

  return (data as Competence[] | null) ?? [];
}

export async function getAdminExperiences(): Promise<Experience[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("experiences")
    .select("*")
    .order("ordre", { ascending: true })
    .order("date_debut", { ascending: false });

  return (data as Experience[] | null) ?? [];
}

export async function getAdminProjets(): Promise<Projet[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("projets")
    .select("*")
    .order("ordre", { ascending: true })
    .order("created_at", { ascending: false });

  return (data as Projet[] | null) ?? [];
}

export async function getAdminFormations(): Promise<Formation[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("formations")
    .select("*")
    .order("ordre", { ascending: true });

  return (data as Formation[] | null) ?? [];
}

export async function getAdminRealisations(): Promise<Realisation[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("realisations")
    .select("*")
    .order("ordre", { ascending: true });

  return (data as Realisation[] | null) ?? [];
}

export async function getAdminMessages(): Promise<Message[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (data as Message[] | null) ?? [];
}

export async function getAdminLiensSociaux(): Promise<LienSocial[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("liens_sociaux")
    .select("*")
    .order("ordre", { ascending: true });

  return (data as LienSocial[] | null) ?? [];
}

export async function getAdminApparence(): Promise<Apparence | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("apparence")
    .select("*")
    .maybeSingle();

  return (data as Apparence | null) ?? null;
}

export async function getAdminSeo(): Promise<Seo | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("seo")
    .select("*")
    .maybeSingle();

  return (data as Seo | null) ?? null;
}
