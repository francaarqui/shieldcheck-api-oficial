const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function testInsert() {
    console.log("Attempting test insert into 'reports'...");
    const { data, error } = await supabase
        .from('reports')
        .insert([{
            content: 'Teste de sistema',
            type: 'text',
            risk_score: 10
        }])
        .select();

    if (error) {
        console.error("FAILED INSERT:", error);
    } else {
        console.log("SUCCESSFUL INSERT:", data);
    }
}

testInsert();
