const testBot = async () => {
    const url = 'http://localhost:3000/api/whatsapp/webhook';

    const messages = [
        {
            test: "Golpe de Pix",
            payload: {
                from: "+5511999999999",
                text: "Oi mãe, troquei de número. Preciso que você pague um boleto pra mim agora, é urgente!"
            }
        },
        {
            test: "Mensagem Segura",
            payload: {
                from: "+5511888888888",
                text: "Olá Tiago, tudo bem? Podemos marcar nossa reunião para as 15h?"
            }
        },
        {
            test: "Link Suspeito",
            payload: {
                from: "+5511777777777",
                text: "Sua conta foi bloqueada! Regularize agora em: http://banco-seguro-atualizacao.xyz"
            }
        }
    ];

    for (const msg of messages) {
        console.log(`\n--- Testando: ${msg.test} ---`);
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(msg.payload)
            });
            const result = await response.json();
            console.log("Status:", response.status);
            console.log("Resposta do Bot:", result.reply);
        } catch (error) {
            console.error("Erro no teste:", error.message);
        }
    }
};

testBot();
