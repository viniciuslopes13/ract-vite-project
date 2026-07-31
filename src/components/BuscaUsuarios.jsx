import { useState, useEffect } from "react";
import axios from "axios";

function BuscaUsuarios(){
      const [usuarios, setUsuarios] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
      useEffect(() => {
        const fetchUsuarios = async () => {

            // Tenta obter os usuários do Local Storage
            const localData = localStorage.getItem("usuarios");
            if (localData) {
                setUsuarios(JSON.parse(localData)); // Carrega dados do Local Storage
                setLoading(false); // Define carregamento como falso
                return; // Sai da função
            }

            try {
                const response = await axios.get("https://jsonplaceholder.typicode.com/users");
                setUsuarios(response.data);
                localStorage.setItem("usuarios", JSON.stringify(response.data)); // Armazena dados no Local Storage
            } catch (error) {
                console.error("Erro ao carregar usuários:", error); // Exibe no console
                setError("Erro ao carregar usuários."); // Define uma mensagem de erro 
            } finally {
                setLoading(false); // Atualiza o estado de carregamento para false
            }
            };
        fetchUsuarios();
      }, []);

      if (loading) return <p>Carregando...</p>;
      if (error) return <p>{error}</p>; 
      return (
        <ul>
        {usuarios.map((usuario) => (
            <li key={usuario.id}>{usuario.name}</li>
        ))}
        </ul>
      );
}

export default BuscaUsuarios;