/**
 * Database type definitions aligned with supabase/migrations/0001_core_identity_and_academics.sql.
 * After deploying migrations to Supabase, you can regenerate this file with:
 *   npx supabase gen types typescript --project-id <project-id> > src/types/database.ts
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      branches: {
        Row: {
          id: string;
          code: string;
          name: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      academic_terms: {
        Row: {
          id: string;
          name: string;
          starts_on: string | null;
          ends_on: string | null;
          is_current: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          starts_on?: string | null;
          ends_on?: string | null;
          is_current?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          starts_on?: string | null;
          ends_on?: string | null;
          is_current?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      sections: {
        Row: {
          id: string;
          branch_id: string;
          academic_term_id: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          branch_id: string;
          academic_term_id: string;
          name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          branch_id?: string;
          academic_term_id?: string;
          name?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sections_branch_id_fkey";
            columns: ["branch_id"];
            isOneToOne: false;
            referencedRelation: "branches";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "sections_academic_term_id_fkey";
            columns: ["academic_term_id"];
            isOneToOne: false;
            referencedRelation: "academic_terms";
            referencedColumns: ["id"];
          },
        ];
      };
      subjects: {
        Row: {
          id: string;
          code: string;
          name: string;
          branch_id: string | null;
          semester_number: number | null;
          credits: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          branch_id?: string | null;
          semester_number?: number | null;
          credits?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          branch_id?: string | null;
          semester_number?: number | null;
          credits?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "subjects_branch_id_fkey";
            columns: ["branch_id"];
            isOneToOne: false;
            referencedRelation: "branches";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: Database["public"]["Enums"]["app_role"];
          roll_number: string | null;
          employee_id: string | null;
          branch_id: string | null;
          section_id: string | null;
          phone: string | null;
          is_verified: boolean;
          avatar_path: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          role?: Database["public"]["Enums"]["app_role"];
          roll_number?: string | null;
          employee_id?: string | null;
          branch_id?: string | null;
          section_id?: string | null;
          phone?: string | null;
          is_verified?: boolean;
          avatar_path?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          role?: Database["public"]["Enums"]["app_role"];
          roll_number?: string | null;
          employee_id?: string | null;
          branch_id?: string | null;
          section_id?: string | null;
          phone?: string | null;
          is_verified?: boolean;
          avatar_path?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_branch_id_fkey";
            columns: ["branch_id"];
            isOneToOne: false;
            referencedRelation: "branches";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_section_id_fkey";
            columns: ["section_id"];
            isOneToOne: false;
            referencedRelation: "sections";
            referencedColumns: ["id"];
          },
        ];
      };
      faculty_assignments: {
        Row: {
          id: string;
          faculty_id: string;
          subject_id: string;
          section_id: string;
          academic_term_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          faculty_id: string;
          subject_id: string;
          section_id: string;
          academic_term_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          faculty_id?: string;
          subject_id?: string;
          section_id?: string;
          academic_term_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      student_enrollments: {
        Row: {
          id: string;
          student_id: string;
          section_id: string;
          academic_term_id: string;
          status: "active" | "promoted" | "completed" | "withdrawn";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          section_id: string;
          academic_term_id: string;
          status?: "active" | "promoted" | "completed" | "withdrawn";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          section_id?: string;
          academic_term_id?: string;
          status?: "active" | "promoted" | "completed" | "withdrawn";
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
      notices: {
        Row: {
          id: string;
          title: string;
          body: string;
          category: "general" | "academic" | "exam" | "event" | "urgent";
          branch_id: string | null;
          is_pinned: boolean;
          published_at: string;
          expires_at: string | null;
          attachment_path: string | null;
          author_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          body: string;
          category?: "general" | "academic" | "exam" | "event" | "urgent";
          branch_id?: string | null;
          is_pinned?: boolean;
          published_at?: string;
          expires_at?: string | null;
          attachment_path?: string | null;
          author_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          body?: string;
          category?: "general" | "academic" | "exam" | "event" | "urgent";
          branch_id?: string | null;
          is_pinned?: boolean;
          published_at?: string;
          expires_at?: string | null;
          attachment_path?: string | null;
          author_id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      holidays: {
        Row: {
          id: string;
          title: string;
          holiday_date: string;
          end_date: string | null;
          category: "national" | "university" | "festival" | "academic_break";
          description: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          holiday_date: string;
          end_date?: string | null;
          category?: "national" | "university" | "festival" | "academic_break";
          description?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          holiday_date?: string;
          end_date?: string | null;
          category?: "national" | "university" | "festival" | "academic_break";
          description?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      timetable_slots: {
        Row: {
          id: string;
          section_id: string;
          subject_id: string;
          faculty_id: string | null;
          day_of_week: number;
          start_time: string;
          end_time: string;
          room: string | null;
          slot_type: "lecture" | "lab" | "tutorial" | "other";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          section_id: string;
          subject_id: string;
          faculty_id?: string | null;
          day_of_week: number;
          start_time: string;
          end_time: string;
          room?: string | null;
          slot_type?: "lecture" | "lab" | "tutorial" | "other";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          section_id?: string;
          subject_id?: string;
          faculty_id?: string | null;
          day_of_week?: number;
          start_time?: string;
          end_time?: string;
          room?: string | null;
          slot_type?: "lecture" | "lab" | "tutorial" | "other";
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      calendar_events: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          event_date: string;
          end_date: string | null;
          start_time: string | null;
          end_time: string | null;
          scope: "campus" | "branch" | "personal";
          branch_id: string | null;
          owner_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          event_date: string;
          end_date?: string | null;
          start_time?: string | null;
          end_time?: string | null;
          scope?: "campus" | "branch" | "personal";
          branch_id?: string | null;
          owner_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          event_date?: string;
          end_date?: string | null;
          start_time?: string | null;
          end_time?: string | null;
          scope?: "campus" | "branch" | "personal";
          branch_id?: string | null;
          owner_id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      resources: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          resource_type:
            | "notes"
            | "syllabus"
            | "pyq"
            | "assignment"
            | "lab_manual"
            | "other";
          subject_id: string | null;
          branch_id: string | null;
          semester_number: number | null;
          storage_path: string;
          original_filename: string;
          mime_type: string | null;
          file_size_bytes: number | null;
          uploaded_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          resource_type?:
            | "notes"
            | "syllabus"
            | "pyq"
            | "assignment"
            | "lab_manual"
            | "other";
          subject_id?: string | null;
          branch_id?: string | null;
          semester_number?: number | null;
          storage_path: string;
          original_filename: string;
          mime_type?: string | null;
          file_size_bytes?: number | null;
          uploaded_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          resource_type?:
            | "notes"
            | "syllabus"
            | "pyq"
            | "assignment"
            | "lab_manual"
            | "other";
          subject_id?: string | null;
          branch_id?: string | null;
          semester_number?: number | null;
          storage_path?: string;
          original_filename?: string;
          mime_type?: string | null;
          file_size_bytes?: number | null;
          uploaded_by?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      attendance_sessions: {
        Row: {
          id: string;
          subject_id: string;
          section_id: string;
          faculty_id: string;
          session_date: string;
          start_time: string | null;
          topic: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          subject_id: string;
          section_id: string;
          faculty_id: string;
          session_date: string;
          start_time?: string | null;
          topic?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          subject_id?: string;
          section_id?: string;
          faculty_id?: string;
          session_date?: string;
          start_time?: string | null;
          topic?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      attendance_records: {
        Row: {
          id: string;
          session_id: string;
          student_id: string;
          status: "present" | "absent" | "late" | "excused";
          remarks: string | null;
          marked_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          student_id: string;
          status: "present" | "absent" | "late" | "excused";
          remarks?: string | null;
          marked_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          student_id?: string;
          status?: "present" | "absent" | "late" | "excused";
          remarks?: string | null;
          marked_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      student_id_cards: {
        Row: {
          id: string;
          user_id: string;
          card_number: string;
          valid_from: string;
          valid_until: string | null;
          status: "active" | "revoked" | "expired";
          verification_token_hash: string;
          photo_path: string | null;
          issued_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          card_number: string;
          valid_from?: string;
          valid_until?: string | null;
          status?: "active" | "revoked" | "expired";
          verification_token_hash: string;
          photo_path?: string | null;
          issued_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          card_number?: string;
          valid_from?: string;
          valid_until?: string | null;
          status?: "active" | "revoked" | "expired";
          verification_token_hash?: string;
          photo_path?: string | null;
          issued_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      fee_invoices: {
        Row: {
          id: string;
          student_id: string;
          academic_term_id: string | null;
          title: string;
          amount_paise: number;
          currency: string;
          due_date: string | null;
          status: "pending" | "partial" | "paid" | "waived" | "overdue";
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          academic_term_id?: string | null;
          title: string;
          amount_paise: number;
          currency?: string;
          due_date?: string | null;
          status?: "pending" | "partial" | "paid" | "waived" | "overdue";
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          academic_term_id?: string | null;
          title?: string;
          amount_paise?: number;
          currency?: string;
          due_date?: string | null;
          status?: "pending" | "partial" | "paid" | "waived" | "overdue";
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      fee_payments: {
        Row: {
          id: string;
          invoice_id: string;
          student_id: string;
          amount_paise: number;
          payment_reference: string | null;
          payment_method: string | null;
          paid_at: string;
          receipt_path: string | null;
          recorded_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          invoice_id: string;
          student_id: string;
          amount_paise: number;
          payment_reference?: string | null;
          payment_method?: string | null;
          paid_at?: string;
          receipt_path?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          invoice_id?: string;
          student_id?: string;
          amount_paise?: number;
          payment_reference?: string | null;
          payment_method?: string | null;
          paid_at?: string;
          receipt_path?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      clubs: {
        Row: {
          id: string;
          name: string;
          category:
            | "technical"
            | "cultural"
            | "sports"
            | "literary"
            | "social"
            | "other";
          description: string | null;
          faculty_advisor_id: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          category?:
            | "technical"
            | "cultural"
            | "sports"
            | "literary"
            | "social"
            | "other";
          description?: string | null;
          faculty_advisor_id?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          category?:
            | "technical"
            | "cultural"
            | "sports"
            | "literary"
            | "social"
            | "other";
          description?: string | null;
          faculty_advisor_id?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      club_events: {
        Row: {
          id: string;
          club_id: string;
          title: string;
          description: string | null;
          event_date: string;
          start_time: string | null;
          end_time: string | null;
          venue: string | null;
          registration_limit: number | null;
          is_published: boolean;
          poster_path: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          title: string;
          description?: string | null;
          event_date: string;
          start_time?: string | null;
          end_time?: string | null;
          venue?: string | null;
          registration_limit?: number | null;
          is_published?: boolean;
          poster_path?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          club_id?: string;
          title?: string;
          description?: string | null;
          event_date?: string;
          start_time?: string | null;
          end_time?: string | null;
          venue?: string | null;
          registration_limit?: number | null;
          is_published?: boolean;
          poster_path?: string | null;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      event_registrations: {
        Row: {
          id: string;
          event_id: string;
          user_id: string;
          status: "registered" | "cancelled";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          user_id: string;
          status?: "registered" | "cancelled";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          user_id?: string;
          status?: "registered" | "cancelled";
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      exams: {
        Row: {
          id: string;
          title: string;
          academic_term_id: string | null;
          exam_type: "minor" | "major" | "practical" | "viva" | "other";
          starts_on: string | null;
          ends_on: string | null;
          results_published: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          academic_term_id?: string | null;
          exam_type?: "minor" | "major" | "practical" | "viva" | "other";
          starts_on?: string | null;
          ends_on?: string | null;
          results_published?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          academic_term_id?: string | null;
          exam_type?: "minor" | "major" | "practical" | "viva" | "other";
          starts_on?: string | null;
          ends_on?: string | null;
          results_published?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      exam_schedules: {
        Row: {
          id: string;
          exam_id: string;
          subject_id: string;
          branch_id: string | null;
          exam_date: string;
          start_time: string;
          end_time: string;
          room: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          exam_id: string;
          subject_id: string;
          branch_id?: string | null;
          exam_date: string;
          start_time: string;
          end_time: string;
          room?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          exam_id?: string;
          subject_id?: string;
          branch_id?: string | null;
          exam_date?: string;
          start_time?: string;
          end_time?: string;
          room?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      exam_results: {
        Row: {
          id: string;
          exam_id: string;
          subject_id: string;
          student_id: string;
          marks_obtained: number;
          max_marks: number;
          grade: string | null;
          remarks: string | null;
          entered_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          exam_id: string;
          subject_id: string;
          student_id: string;
          marks_obtained: number;
          max_marks: number;
          grade?: string | null;
          remarks?: string | null;
          entered_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          exam_id?: string;
          subject_id?: string;
          student_id?: string;
          marks_obtained?: number;
          max_marks?: number;
          grade?: string | null;
          remarks?: string | null;
          entered_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      current_user_role: {
        Args: Record<string, never>;
        Returns: Database["public"]["Enums"]["app_role"];
      };
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "student" | "faculty" | "admin";
    };
    CompositeTypes: Record<string, never>;
  };
};
