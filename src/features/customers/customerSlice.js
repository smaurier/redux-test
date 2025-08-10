//Initial State
const InitialStateCustomer = {
  fullName: '',
  nationalID: '',
  createdAt: ''
}

//Reducer
export default function customerReducer(state = InitialStateCustomer, action) {
  switch (action.type) {
    case 'customer/createCustomer':
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt
      }
    case 'customer/updateCustomer':
      return {
        ...state,
        fullName: action.payload
      }
    default:
      return state;
  }
}

// Action creators
export function createCustomer(fullName, nationalID) {
  return { type: 'customer/createCustomer', payload: { fullName, nationalID, createdAt: new Date().toISOString() } }
}

export function updateName(fullName) {
  return { type: 'customer/updateCustomer', payload: fullName }
}