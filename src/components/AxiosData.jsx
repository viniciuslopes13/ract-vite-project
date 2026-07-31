import axios from "axios";

function AxiosData(){
    /*
    axios.get('https://jsonplaceholder.typicode.com/users')
        .then(response => console.log(response.data))
        .catch(error => console.error('Erro na requisição:', error));
    */

    /** Estrutura do async/await com a biblioteca Axios */
    async function axiosData() {
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/users");
            console.log(response.data);
        } catch (error) {
            console.error("Erro na requisição:", error);
        }
    }
    axiosData();
    
    return <h1>Exemplo de uso do Axios</h1>;
}

export default AxiosData;