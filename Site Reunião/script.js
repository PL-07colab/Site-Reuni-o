import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-firestore.js";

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

const formUnified = document.getElementById('feedbackFormUnified');

if (formUnified) {
    formUnified.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = formUnified.querySelector('button[type="submit"]');
        const nome = formUnified.querySelector('#autor').value.trim();
        const lojaSelecionada = formUnified.querySelector('#loja').value;
        const categoria = formUnified.querySelector('#categoria').value;
        const mensagem = formUnified.querySelector('#mensagem').value.trim();

        if (!nome || !lojaSelecionada || !categoria || !mensagem) {
            alert("Todos os campos são obrigatórios!");
            return;
        }

        btn.disabled = true;
        const originalText = btn.innerText;
        btn.innerText = "Enviando...";

        try {
            await addDoc(collection(db, "sugestoes_reuniao"), {
                funcionario: nome,
                loja: lojaSelecionada,
                categoria: categoria,
                comentario: mensagem,
                data_envio: serverTimestamp(),
                visto: false
            });

            alert("Pauta enviada com sucesso!");
            formUnified.reset();

        } catch (error) {
            alert("Erro ao enviar. Tente novamente.");
        } finally {
            btn.disabled = false;
            btn.innerText = originalText;
        }
    });
}