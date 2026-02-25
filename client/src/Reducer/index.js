import { combineReducers } from "redux";
import contactReducer from "./ContactReducer";
import userReducer from "./UserReducer";

const rootReducer = combineReducers({
    contactReducer, // Gère la liste des contacts
    userReducer     // Gère l'authentification
});

export default rootReducer;
