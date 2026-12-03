export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      konnect_group_members: {
        Row: {
          expires_at: string
          group_id: string
          id: string
          joined_at: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          group_id: string
          id?: string
          joined_at?: string
          session_id: string
        }
        Update: {
          expires_at?: string
          group_id?: string
          id?: string
          joined_at?: string
          session_id?: string
        }
        Relationships: []
      }
      konnect_group_messages: {
        Row: {
          content: string
          created_at: string
          expires_at: string
          from_session: string
          group_id: string
          id: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          expires_at?: string
          from_session: string
          group_id: string
          id?: string
          kind?: string
        }
        Update: {
          content?: string
          created_at?: string
          expires_at?: string
          from_session?: string
          group_id?: string
          id?: string
          kind?: string
        }
        Relationships: []
      }
      konnect_group_requests: {
        Row: {
          created_at: string
          expires_at: string
          from_session: string
          group_id: string
          id: string
          kind: string
          status: string
          to_session: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          from_session: string
          group_id: string
          id?: string
          kind?: string
          status?: string
          to_session?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          from_session?: string
          group_id?: string
          id?: string
          kind?: string
          status?: string
          to_session?: string | null
        }
        Relationships: []
      }
      konnect_groups: {
        Row: {
          created_at: string
          description: string | null
          event_type: string
          expires_at: string
          id: string
          location_address: string | null
          location_lat: number
          location_lng: number
          location_name: string | null
          max_size: number
          mode: string
          name: string
          owner_session: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_type: string
          expires_at?: string
          id?: string
          location_address?: string | null
          location_lat: number
          location_lng: number
          location_name?: string | null
          max_size?: number
          mode: string
          name: string
          owner_session: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_type?: string
          expires_at?: string
          id?: string
          location_address?: string | null
          location_lat?: number
          location_lng?: number
          location_name?: string | null
          max_size?: number
          mode?: string
          name?: string
          owner_session?: string
        }
        Relationships: []
      }
      konnect_messages: {
        Row: {
          content: string
          created_at: string
          expires_at: string
          from_session: string
          id: string
          kind: string
          to_session: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          expires_at?: string
          from_session: string
          id?: string
          kind?: string
          to_session: string
        }
        Update: {
          content?: string
          created_at?: string
          expires_at?: string
          from_session?: string
          id?: string
          kind?: string
          to_session?: string
        }
        Relationships: []
      }
      konnect_requests: {
        Row: {
          created_at: string
          expires_at: string
          from_session: string
          id: string
          status: string
          to_session: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          from_session: string
          id?: string
          status?: string
          to_session: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          from_session?: string
          id?: string
          status?: string
          to_session?: string
        }
        Relationships: []
      }
      konnect_users: {
        Row: {
          age: number | null
          created_at: string
          email: string | null
          event_type: string | null
          expires_at: string
          gender: string | null
          id: string
          instagram: string | null
          intent: string
          interests: string[] | null
          location_accuracy_m: number | null
          location_address: string | null
          location_lat: number
          location_lng: number
          location_name: string | null
          mode: string
          name: string
          photo_url: string | null
          session_id: string
          skills: string | null
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          created_at?: string
          email?: string | null
          event_type?: string | null
          expires_at?: string
          gender?: string | null
          id?: string
          instagram?: string | null
          intent?: string
          interests?: string[] | null
          location_accuracy_m?: number | null
          location_address?: string | null
          location_lat: number
          location_lng: number
          location_name?: string | null
          mode?: string
          name: string
          photo_url?: string | null
          session_id: string
          skills?: string | null
        }
        Update: {
          age?: number | null
          created_at?: string
          email?: string | null
          event_type?: string | null
          expires_at?: string
          gender?: string | null
          id?: string
          instagram?: string | null
          intent?: string
          interests?: string[] | null
          location_accuracy_m?: number | null
          location_address?: string | null
          location_lat?: number
          location_lng?: number
          location_name?: string | null
          mode?: string
          name?: string
          photo_url?: string | null
          session_id?: string
          skills?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
