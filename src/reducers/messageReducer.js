
//type State = string

import {SET_MESSAGE} from "../actions/weatherActions.js";

export const messageReducer = (state = 'Enter city name', action) => {
    switch(action.type){
        case SET_MESSAGE:
            return action.payload;

        default:
            return state;
    }
}