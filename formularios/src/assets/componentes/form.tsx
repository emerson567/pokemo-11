import { useState } from 'react';
import { loginApi, getPokemonApi } from "../../lib/api";
import Cookies from 'js-cookie';

export default function Form() {
  // --- El estado y la lógica permanecen idénticos ---
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await loginApi(username, password);
      setToken(res.token);
      Cookies.set('jwt_token', res.token, { expires: 1 });

      const pokeList = await getPokemonApi(res.token);
      setPokemons(pokeList);
    } catch (err) {
      setError("Usuario o contraseña incorrectos");
    }
  };

  // --- El JSX (la estructura) permanece idéntico ---
  if (!token) {
    return (
      <div style={styles.loginContainer}>
        <div style={styles.loginBox}>
          <div style={styles.loginHeader}>
            {/* Este es el "logo" que hemos re-estilizado */}
            <div style={styles.pokeball}>+</div>
            <h1 style={styles.title}>Bienvenido</h1>
            <p style={styles.subtitle}>Inicia sesión para ver tu Pokédex</p>
          </div>
          
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label htmlFor="username" style={styles.label}>Usuario</label>
              <input
                id="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                style={styles.input}
                placeholder="Ingresa tu usuario"
              />
            </div>

            <div style={styles.inputGroup}>
              <label htmlFor="password" style={styles.label}>Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={styles.input}
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <button type="submit" style={styles.button}>
              Iniciar Sesión
            </button>

            {error && <p style={styles.error}>{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboard}>
      <div style={styles.navbar}>
        <div style={styles.navContent}>
          <h1 style={styles.navTitle}>PokéAuth 🔴</h1>
          <button onClick={() => { setToken(null); setPokemons([]); Cookies.remove('jwt_token'); }} style={styles.logoutBtn}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div style={styles.content}>
        <h2 style={styles.pokeCount}>Pokémon Capturados: {pokemons.length}</h2>
        <div style={styles.grid}>
          {pokemons.map(poke => (
            <div key={poke.id} style={styles.card}>
              <img src={poke.foto} alt={poke.nombre} style={styles.cardImage} />
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{poke.nombre}</h3>
                <p style={styles.cardStat}>Poder: {poke.poder}</p>
                <p style={styles.cardStat}>Tamaño: {poke.tamano}</p>
                <p style={styles.cardStat}>Peso: {poke.peso}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 🔥 NUEVOS ESTILOS ---
// Aquí es donde ocurre toda la magia del rediseño.
const styles = {
  loginContainer: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(circle, #2a2c3a 0%, #1a1b26 100%)',
    padding: '20px',
    fontFamily: "'Inter', 'Roboto', 'system-ui', sans-serif",
  } as React.CSSProperties,
  
  loginBox: {
    background: 'white',
    borderRadius: '16px',
    padding: '40px 35px',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
  } as React.CSSProperties,
  
  loginHeader: {
    textAlign: 'center',
    marginBottom: '30px',
  } as React.CSSProperties,
  
  pokeball: {
    fontSize: '40px',
    background: '#e74c3c', // Rojo Pokeball
    color: 'white',
    borderRadius: '50%',
    width: '70px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px',
    boxShadow: '0 4px 15px rgba(231, 76, 60, 0.3)',
  } as React.CSSProperties,
  
  title: {
    fontSize: '28px',
    fontWeight: '700', // Más grueso
    color: '#1a1b26', // Color carbón
    marginBottom: '8px',
  } as React.CSSProperties,
  
  subtitle: {
    color: '#555',
    fontSize: '15px',
  } as React.CSSProperties,
  
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  } as React.CSSProperties,
  
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  } as React.CSSProperties,
  
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  } as React.CSSProperties,
  
  input: {
    padding: '15px', // Más padding
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '10px',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    outline: 'none',
    background: '#f9f9f9',
    color: '#111',
    fontFamily: "'Inter', 'Roboto', 'system-ui', sans-serif",
  } as React.CSSProperties,
  
  button: {
    padding: '15px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: 'white',
    background: '#e74c3c', // Rojo Pokeball
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 15px rgba(231, 76, 60, 0.4)',
    marginTop: '10px',
    fontFamily: "'Inter', 'Roboto', 'system-ui', sans-serif",
  } as React.CSSProperties,
  
  error: {
    color: '#e74c3c', // Coincide con el tema rojo
    fontSize: '14px',
    textAlign: 'center',
    marginTop: '10px',
  } as React.CSSProperties,

  // --- NUEVOS ESTILOS DEL DASHBOARD ---
  dashboard: {
    minHeight: '100vh',
    background: '#f4f7f6', // Un gris muy claro
    fontFamily: "'Inter', 'Roboto', 'system-ui', sans-serif",
  } as React.CSSProperties,
  
  navbar: {
    background: '#e74c3c', // Rojo Pokeball
    padding: '20px 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  } as React.CSSProperties,
  
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as React.CSSProperties,
  
  navTitle: {
    color: 'white',
    fontSize: '24px',
    fontWeight: '700',
  } as React.CSSProperties,
  
  logoutBtn: {
    padding: '10px 24px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#e74c3c', // Texto rojo
    background: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    fontFamily: "'Inter', 'Roboto', 'system-ui', sans-serif",
  } as React.CSSProperties,
  
  content: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
  } as React.CSSProperties,
  
  pokeCount: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a1b26',
    marginBottom: '30px',
    textAlign: 'center',
  } as React.CSSProperties,
  
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '24px',
  } as React.CSSProperties,
  
  card: {
    background: 'white',
    borderRadius: '12px', // Bordes más sutiles
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
    border: '1px solid #eee',
  } as React.CSSProperties,
  
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    // Fondo de carga más neutral
    background: 'linear-gradient(135deg, #eef2f3 0%, #fafafa 100%)', 
  } as React.CSSProperties,
  
  cardBody: {
    padding: '20px',
  } as React.CSSProperties,
  
  cardTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#e74c3c', // Título con el color del tema
    marginBottom: '12px',
    textTransform: 'capitalize',
  } as React.CSSProperties,
  
  cardStat: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '6px',
  } as React.CSSProperties,
};