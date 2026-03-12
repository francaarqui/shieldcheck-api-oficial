const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const emailToPromote = 'tiagoafranca@gmail.com';

async function promoteUser() {
    console.log(`Promovendo: ${emailToPromote}...`);
    const { data, error } = await supabase
        .from('users')
        .update({ plan: 'PREMIUM', points: 9999 })
        .eq('email', emailToPromote)
        .select();

    if (error) {
        console.error('Erro ao promover:', error);
    } else {
        console.log('Sucesso! Usuário promovido:', JSON.stringify(data, null, 2));
    }
}

promoteUser();
