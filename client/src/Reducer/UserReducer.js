import { 
    LOAD_USER, 
    REGISTER_USER, 
    LOGIN_USER, 
    FAIL_USER, 
    LOGOUT_USER, 
    CURRENT_USER 
} from "../ActionsTypes/UserTypes";

const initialState = {
    user: null,        
    load: false,       
    errors: null,      
    isAuth: false      
};

const userReducer = (state = initialState, { type, payload }) => {
    switch (type) {
        case LOAD_USER:
            return { ...state, load: true };

        case REGISTER_USER:
        case LOGIN_USER:
            // Note : localStorage.setItem est déjà fait dans l'action, 
            // mais le laisser ici ne bloque pas le code.
            return { 
                ...state, 
                load: false, 
                user: payload.user, 
                isAuth: true, 
                errors: null 
            };

        case CURRENT_USER:
            return { 
                ...state, 
                load: false, 
                user: payload, 
                isAuth: true 
            };

        case FAIL_USER:
            return { 
                ...state, 
                load: false, 
                errors: payload, 
                isAuth: false 
            };

        case LOGOUT_USER:
            localStorage.removeItem("token");
            return { 
                ...state, 
                user: null, 
                isAuth: false, 
                errors: null 
            };

        default:
            return state;
    }
};

export default userReducer;
