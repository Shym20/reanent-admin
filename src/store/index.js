import { createStore } from 'redux';
import reducer from './reducer';
import { createStoreHook } from 'react-redux';

// ==============================|| REDUX - MAIN STORE ||============================== //

const store = createStoreHook(reducer);
const persister = '';

export { store, persister };
