javascript
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dwyktyjwyonrvioitzbh.supabase.co';

const SUPABASE_KEY = 'sb_publishable_vcuQPq3R5_2a5HXGQGbr8Q_y7eDVwkH';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Test Supabase API connection
export async function testSupabaseConnection() {
    try {
        const response = await fetch(
            `${SUPABASE_URL}/auth/v1/health`,
            {
                method: 'GET',
                headers: {
                    apikey: SUPABASE_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        console.log('MITCampusCare: Supabase Connected Successfully!');
        return true;

    } catch (error) {
        console.error('Supabase Connection Failed:', error.message);
        return false;
    }
}

// Initialize connection test
testSupabaseConnection();
```