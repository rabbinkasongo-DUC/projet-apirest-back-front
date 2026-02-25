import axios from "axios";
// Correction de la source de l'import
import { LOAD_USER, REGISTER_USER, FAIL_USER } from "../ActionsTypes/UserTypes";

export const register = (newUser) => async (dispatch) => {
    dispatch({ type: LOAD_USER });
    try {
        // Envoi des données au backend
        let result = await axios.post("/api/user/register", newUser);
        
        // Dispatch du succès avec les données (user + token)
        dispatch({ type: REGISTER_USER, payload: result.data }); 

        // Sauvegarde du token
        localStorage.setItem("token", result.data.token);
    } catch (error) {
        dispatch({ 
            type: FAIL_USER, 
            payload: error.response.data.errors || error.response.data.msg 
        });
    }
};
