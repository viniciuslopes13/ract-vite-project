import axios from 'axios';


function FetchData(){
    
    /* Uso do Fetch com async/awayt*/
    /*const fetchData = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
        throw new Error(`Erro: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Erro na requisição:", error);
    }
    };
    fetchData();*/
    

    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Erro na requisição:', error));

    return <h1>Exemplo de uso da Fetch API</h1>;
    
}
export default FetchData;