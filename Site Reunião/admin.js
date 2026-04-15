import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
import { getFirestore, collection, query, getDocs } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDqp4gsmW7ODfA2nUggYp--1ptmvIZTTTg",
  authDomain: "pauta-reuniao.firebaseapp.com",
  projectId: "pauta-reuniao",
  storageBucket: "pauta-reuniao.firebasestorage.app",
  messagingSenderId: "8552762495",
  appId: "1:8552762495:web:b68a8c65a92db0f75bc34a",
  measurementId: "G-WH93DSYB2D"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const senhaCorreta = "ADM2864"; 

document.getElementById('btnEntrar').addEventListener('click', () => {
    const senhaDigitada = document.getElementById('campoSenha').value;
    if (senhaDigitada === senhaCorreta) {
        document.getElementById('bloqueio').style.display = 'none';
        carregarPautas();
    } else {
        alert("Senha incorreta!");
    }
});

async function carregarPautas(dataFiltro = null) {
    const listaElemento = document.getElementById('listaPautas');
    listaElemento.innerHTML = "<p style='text-align: center;'>Buscando pautas...</p>";

    try {
        const q = query(collection(db, "sugestoes_reuniao"));
        const querySnapshot = await getDocs(q);
        let pautas = [];

        querySnapshot.forEach((doc) => {
            pautas.push({ id: doc.id, ...doc.data() });
        });

        if (dataFiltro) {
            pautas = pautas.filter(p => {
                if (!p.data_envio) return false;
                const dataDoc = p.data_envio.toDate().toISOString().split('T')[0];
                return dataDoc === dataFiltro;
            });
        }

        pautas.sort((a, b) => a.funcionario.localeCompare(b.funcionario));

        listaElemento.innerHTML = "";

        if (pautas.length === 0) {
            listaElemento.innerHTML = "<p style='text-align: center;'>Nenhuma pauta encontrada.</p>";
            return;
        }

        pautas.forEach((dados) => {
            const dataFormatada = dados.data_envio ? dados.data_envio.toDate().toLocaleString('pt-BR') : "Sem data";
            const card = document.createElement('div');
            card.className = `pauta-card ${dados.loja}`;
            card.innerHTML = `
                <div class="info">
                    <strong>${dados.funcionario}</strong> | ${dados.loja} | <small>${dataFormatada}</small>
                    <br><span class="badge">${dados.categoria}</span>
                </div>
                <div class="mensagem">${dados.comentario}</div>
            `;
            listaElemento.appendChild(card);
        });
    } catch (error) {
        listaElemento.innerHTML = "<p style='text-align: center;'>Erro ao carregar os dados.</p>";
    }
}

document.getElementById('btnFiltrar').addEventListener('click', () => {
    const dataInput = document.getElementById('filtroData').value;
    if (dataInput) carregarPautas(dataInput);
    else alert("Selecione uma data primeiro!");
});

document.getElementById('btnLimpar').addEventListener('click', () => {
    document.getElementById('filtroData').value = "";
    carregarPautas();
});