import { useState } from 'react';
import './App.css';

function Exercicio1() {
  const [contador, setContador] = useState(0);

  return (
    <div className="exercise-card">
      <h2>1. Contador com limite</h2>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Valor: {contador}</p>
      <div style={{ marginTop: '15px' }}>
        <button 
          disabled={contador === 0} 
          onClick={() => setContador(prev => prev - 1)}
        >
          - Decrementar
        </button>
        <button 
          disabled={contador === 10} 
          onClick={() => setContador(prev => prev + 1)}
        >
          + Incrementar
        </button>
        <button 
          disabled={contador === 10} 
          onClick={() => setContador(prev => Math.min(prev + 3, 10))}
        >
          +3 Incrementar
        </button>
        <button className="btn-danger" onClick={() => setContador(0)}>
          Resetar
        </button>
      </div>
    </div>
  );
}

function Exercicio2() {
  const [temaEscuro, setTemaEscuro] = useState(false);

  return (
    <div className={`exercise-card ${temaEscuro ? 'dark-theme' : ''}`}>
      <h2>2. Toggle de tema claro/escuro</h2>
      <button onClick={() => setTemaEscuro(prev => !prev)}>
        {temaEscuro ? '☀️ Mudar para Modo Claro' : '🌙 Mudar para Modo Escuro'}
      </button>
    </div>
  );
}

function Exercicio3() {
  const [formulario, setFormulario] = useState({
    nome: '',
    email: '',
    senha: ''
  });
  const [cadastrados, setCadastrados] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormulario(prev => ({ ...prev, [name]: value }));
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValido = regexEmail.test(formulario.email);
  
  const valido = formulario.nome.trim() !== '' && 
                 emailValido && 
                 formulario.senha.length >= 6;

  function cadastrar() {
    setCadastrados(prev => [...prev, formulario]);
    setFormulario({ nome: '', email: '', senha: '' });
  }

  return (
    <div className="exercise-card">
      <h2>3. Formulário de cadastro</h2>
      <div className="form-group">
        <input 
          name="nome" 
          placeholder="Nome completo" 
          value={formulario.nome} 
          onChange={handleChange} 
        />
        
        <div>
          <input 
            name="email" 
            type="email" 
            placeholder="E-mail" 
            value={formulario.email} 
            onChange={handleChange} 
            style={{ marginBottom: '5px' }}
          />
          {formulario.email.length > 0 && !emailValido && (
            <p className="feedback-text error" style={{ fontSize: '0.8rem', marginTop: 0 }}>
              Formato de e-mail inválido.
            </p>
          )}
        </div>

        <input 
          name="senha" 
          type="password" 
          placeholder="Senha (mín. 6 caracteres)" 
          value={formulario.senha} 
          onChange={handleChange} 
        />
        
        <button 
          disabled={!valido} 
          onClick={cadastrar}
        >
          Cadastrar
        </button>
      </div>
      
      {cadastrados.length > 0 && (
        <div style={{ marginTop: '20px', background: '#f0f8ff', padding: '15px', borderRadius: '5px', border: '1px solid #cce5ff' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#004085' }}>Usuários Cadastrados:</h4>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            {cadastrados.map((user, index) => (
              <li key={index} style={{ marginBottom: '5px' }}>
                <strong>{user.nome}</strong> ({user.email})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Exercicio4() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  function adicionar() {
    if (texto.trim() === '') return;
    const nova = {
      id: Date.now(),
      texto: texto,
      concluida: false
    };
    setTarefas(prev => [...prev, nova]);
    setTexto('');
  }

  function alternar(id) {
    setTarefas(prev => prev.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t));
  }

  function remover(id) {
    setTarefas(prev => prev.filter(t => t.id !== id));
  }

  const concluidas = tarefas.filter(t => t.concluida).length;
  const total = tarefas.length;

  return (
    <div className="exercise-card">
      <h2>4. Lista de tarefas</h2>
      <div style={{ display: 'flex', gap: '10px', maxWidth: '400px' }}>
        <input 
          value={texto} 
          onChange={e => setTexto(e.target.value)} 
          placeholder="Digite uma nova tarefa..."
          onKeyDown={e => e.key === 'Enter' && adicionar()}
        />
        <button onClick={adicionar}>Adicionar</button>
      </div>

      <ul className="task-list">
        {tarefas.map(t => (
          <li key={t.id} className="task-item">
            <input 
              type="checkbox" 
              checked={t.concluida} 
              onChange={() => alternar(t.id)} 
            />
            <span style={{ 
              textDecoration: t.concluida ? 'line-through' : 'none',
              color: t.concluida ? '#888' : 'inherit'
            }}>
              {t.texto}
            </span>
            <button className="btn-danger" onClick={() => remover(t.id)}>Remover</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '15px', fontWeight: 'bold' }}>
        {total === 0 && <p style={{ color: '#666' }}>Nenhuma tarefa adicionada ainda.</p>}
        {total > 0 && <p>{concluidas} de {total} tarefas concluídas</p>}
        {total > 0 && concluidas === total && <p className="feedback-text success">🎉 Parabéns! Você concluiu todas as tarefas!</p>}
      </div>
    </div>
  );
}

function Loja({ produtos, aoAdicionar }) {
  return (
    <div className="col">
      <h3 style={{ marginTop: 0 }}>Loja de Produtos</h3>
      {produtos.map(p => (
        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', background: '#fff', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}>
          <span><strong>{p.nome}</strong> <br/><span style={{color: '#666'}}>R$ {p.preco.toFixed(2)}</span></span>
          <button onClick={() => aoAdicionar(p)} style={{ margin: 0 }}>Comprar</button>
        </div>
      ))}
    </div>
  );
}

function Carrinho({ itens, aoRemover }) {
  const total = itens.reduce((soma, item) => soma + item.preco, 0);

  return (
    <div className="col">
      <h3 style={{ marginTop: 0 }}>Seu Carrinho</h3>
      {itens.length === 0 ? (
        <p style={{ color: '#666' }}>O carrinho está vazio.</p>
      ) : (
        <ul style={{ paddingLeft: '0', margin: '0 0 15px 0', listStyle: 'none' }}>
          {itens.map((item) => (
            <li key={item.cartId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', background: '#fff', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}>
              <span>{item.nome} - <span style={{ color: '#666' }}>R$ {item.preco.toFixed(2)}</span></span>
              <button 
                className="btn-danger" 
                style={{ padding: '4px 8px', margin: 0 }} 
                onClick={() => aoRemover(item.cartId)}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      )}
      <h4 style={{ margin: 0, paddingTop: '10px', borderTop: '2px solid #ddd' }}>
        Total: R$ {total.toFixed(2)}
      </h4>
    </div>
  );
}

function Exercicio5() {
  const [carrinho, setCarrinho] = useState([]);

  const produtosDisponiveis = [
    { id: 1, nome: 'Teclado Mecânico', preco: 150 },
    { id: 2, nome: 'Mouse Gamer', preco: 80 },
    { id: 3, nome: 'Monitor 24"', preco: 900 },
    { id: 4, nome: 'Cabo HDMI', preco: 30 }
  ];

  function adicionarAoCarrinho(produto) {
    const itemUnico = { ...produto, cartId: crypto.randomUUID() };
    setCarrinho(prev => [...prev, itemUnico]);
  }

  function removerDoCarrinho(cartId) {
    setCarrinho(prev => prev.filter(item => item.cartId !== cartId));
  }

  return (
    <div className="exercise-card">
      <h2>5. Carrinho de compras</h2>
      <div className="flex-row">
        <Loja produtos={produtosDisponiveis} aoAdicionar={adicionarAoCarrinho} />
        <Carrinho itens={carrinho} aoRemover={removerDoCarrinho} />
      </div>
    </div>
  );
}

function Exercicio6() {
  const [senha, setSenha] = useState('');
  const [senhasSalvas, setSenhasSalvas] = useState([]);

  const temTamanho = senha.length >= 8;
  const temNumero = /\d/.test(senha);
  const temMaiuscula = /[A-Z]/.test(senha);

  const valido = temTamanho && temNumero && temMaiuscula;

  function salvarSenha() {
    setSenhasSalvas(prev => [...prev, senha]);
    setSenha('');
  }

  return (
    <div className="exercise-card">
      <h2>6. Senha forte com feedback</h2>
      <div style={{ maxWidth: '350px' }}>
        <input 
          type="password" 
          placeholder="Digite a senha" 
          value={senha} 
          onChange={(e) => setSenha(e.target.value)} 
          style={{ marginBottom: '15px' }}
        />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', background: '#f8f9fa', padding: '15px', borderRadius: '5px' }}>
          <p className={`feedback-text ${temTamanho ? 'success' : 'error'}`}>
            {temTamanho ? '✅' : '❌'} Pelo menos 8 caracteres
          </p>
          <p className={`feedback-text ${temNumero ? 'success' : 'error'}`}>
            {temNumero ? '✅' : '❌'} Pelo menos um número
          </p>
          <p className={`feedback-text ${temMaiuscula ? 'success' : 'error'}`}>
            {temMaiuscula ? '✅' : '❌'} Pelo menos uma letra maiúscula
          </p>
        </div>

        <button 
          disabled={!valido} 
          onClick={salvarSenha}
        >
          Salvar Nova Senha
        </button>

        {senhasSalvas.length > 0 && (
          <div style={{ marginTop: '20px', background: '#e8f8f5', padding: '15px', borderRadius: '5px', border: '1px solid #1abc9c' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#16a085' }}>Senhas Fortes Salvas:</h4>
            <ul style={{ margin: 0, paddingLeft: '20px', fontFamily: 'monospace', fontSize: '1.1rem' }}>
              {senhasSalvas.map((s, index) => (
                <li key={index} style={{ marginBottom: '5px' }}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-container">
      <h1>Prática: React useState</h1>
      <Exercicio1 />
      <Exercicio2 />
      <Exercicio3 />
      <Exercicio4 />
      <Exercicio5 />
      <Exercicio6 />
    </div>
  );
}

export default App;