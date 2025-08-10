import { combineReducers, createStore } from "redux"

//InitialState
const intialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: ""
}

const InitialStateCustomer = {
  fullName: '',
  nationalID: '',
  createdAt: ''
}


// Reducers
function accountReducer(state = intialStateAccount, action) {
  switch (action.type) {
    case 'account/deposit':
      return { ...state, balance: state.balance + action.payload }
    case 'account/withdraw':
      return { ...state, balance: state.balance - action.payload }
    case 'account/requestLoan':
      if (state.loan > 0) return state
      return { ...state, loan: action.payload.amount, loanPurpose: action.payload.purpose, balance: state.balance + action.payload.amount }
    case 'account/payLoan':
      return { ...state, loan: 0, loanPurpose: "", balance: state.balance - state.loan }
    default:
      return state;
  }
}

function customerReducer(state = InitialStateCustomer, action) {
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

// Combine reducers et creation du store
const rootReducer = combineReducers({ account: accountReducer, customer: customerReducer })

const store = createStore(rootReducer)


// Action creators functions
function deposit(amount) {
  return { type: 'account/deposit', payload: amount }
}

function withdraw(amount) {
  return { type: 'account/withdraw', payload: amount }
}

function requestLoan(amount, purpose) {
  return {
    type: "account/requestLoan",
    payload: { amount, purpose }
  }
}

function payLoan() {
  return { type: "account/payLoan" }
}

function createCustomer(fullName, nationalID) {
  return { type: 'customer/createCustomer', payload: { fullName, nationalID, createdAt: new Date().toISOString() } }
}

function updateName(fullName) {
  return { type: 'customer/updateCustomer', payload: fullName }
}

////////////

store.dispatch(deposit(500))
console.log(store.getState())

