import Cookies from 'js-cookie'

const GATE_KEY = 'ztc-gate'
const GATE_VALUE = 'unlocked'
// 7 days
const EXPIRES = 7

export const gateService = {

    unlock() {
        Cookies.set(GATE_KEY, GATE_VALUE, {
            expires: EXPIRES,
            sameSite: 'strict'
        })
    },

    isUnlocked() {
        return Cookies.get(GATE_KEY) === GATE_VALUE
    },

    lock() {
        Cookies.remove(GATE_KEY)
    }
}