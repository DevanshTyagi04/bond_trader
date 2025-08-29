export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
        };
      };
      bonds: {
        Row: {
          id: string;
          name: string;
          rating: string;
          face_value: number;
          interest_rate: number;
          maturity_date: string; // ISO date string
        };
        Insert: {
          id?: string;
          name: string;
          rating: string;
          face_value: number;
          interest_rate: number;
          maturity_date: string;
        };
        Update: {
          id?: string;
          name?: string;
          rating?: string;
          face_value?: number;
          interest_rate?: number;
          maturity_date?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          buyer_id: string | null;
          seller_id: string | null;
          bond_id: string;
          price: number;
          timestamp: string; // ISO timestamp
        };
        Insert: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          bond_id: string;
          price: number;
          timestamp?: string;
        };
        Update: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          bond_id?: string;
          price?: number;
          timestamp?: string;
        };
      };
      holdings: {
        Row: {
          id: string;
          user_id: string;
          bond_id: string;
          quantity: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          bond_id: string;
          quantity: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          bond_id?: string;
          quantity?: number;
        };
      };
    };
  };
}

export type UserRow = Database['public']['Tables']['users']['Row'];
export type Bond = Database['public']['Tables']['bonds']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];
export type Holding = Database['public']['Tables']['holdings']['Row'];
