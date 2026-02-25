import axios from "axios";
import { 
    FAIL_CONTACTS, 
    GET_CONTACTS, 
    LOAD_CONTACTS, 
    GET_CONTACT 
} from "../ActionsTypes/ContactTypes";

export const getContacts = () => async (dispatch) => {
    dispatch({ type: LOAD_CONTACTS });
    try {
        let result = await axios.get("/api/contact/all-user");
        dispatch({ type: GET_CONTACTS, payload: result.data.listContacts });
    } catch (error) {
        dispatch({ type: FAIL_CONTACTS, payload: error.response });
    }
};

export const addContact = (newContact) => async (dispatch) => {
    try {
        await axios.post("/api/contact/add", newContact);
        dispatch(getContacts());
    } catch (error) {
        dispatch({ type: FAIL_CONTACTS, payload: error.response.data.errors });
    }
};

export const deleteContact = (id) => async (dispatch) => {
    try {
        await axios.delete(`/api/contact/${id}`);
        dispatch(getContacts());
    } catch (error) {
        dispatch({ type: FAIL_CONTACTS, payload: error.response });
    }
};

export const editContact = (id, updatedContact) => async (dispatch) => {
    try {
        await axios.put(`/api/contact/${id}`, updatedContact);
        dispatch(getContacts());
    } catch (error) {
        dispatch({ type: FAIL_CONTACTS, payload: error.response });
    }
};

export const getContact = (id) => async (dispatch) => {
    dispatch({ type: LOAD_CONTACTS });
    try {
        let result = await axios.get(`/api/contact/${id}`);
        dispatch({ type: GET_CONTACT, payload: result.data.contactToGet });
    } catch (error) {
        dispatch({ type: FAIL_CONTACTS, payload: error.response });
    }
};
