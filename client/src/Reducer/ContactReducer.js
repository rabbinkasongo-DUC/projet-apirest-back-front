import { 
    FAIL_CONTACTS, 
    GET_CONTACT, 
    GET_CONTACTS, 
    LOAD_CONTACTS 
} from "../ActionsTypes/ContactTypes";

const initialState = {
    listContacts: [],
    oneContact: {}, // Utilisé pour stocker le contact à modifier
    errors: null,
    load: false
};

const contactReducer = (state = initialState, { type, payload }) => {
    switch (type) {
        case LOAD_CONTACTS:
            return { 
                ...state, 
                load: true 
            };

        case GET_CONTACTS:
            return { 
                ...state, 
                load: false, 
                listContacts: payload 
            };

        case GET_CONTACT:
            return { 
                ...state, 
                load: false, 
                oneContact: payload 
            };

        case FAIL_CONTACTS:
            return { 
                ...state, 
                load: false, 
                errors: payload 
            };

        default:
            return state;
    }
};

export default contactReducer;
