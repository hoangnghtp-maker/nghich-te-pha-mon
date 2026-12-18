const speechRules=Object.freeze({minLines:3,maxLines:8,shout:125,spoken:180,narration:220})
const speechCaps=Object.freeze({
 'hét':speechRules.shout,'hô':speechRules.shout,
 'nói':speechRules.spoken,'nghĩ':speechRules.spoken,'thì thầm':speechRules.spoken,
 'lời dẫn':speechRules.narration
})
const speechLength=text=>Array.from(text).length
const pendingText='[CHỜ CHATGPT]'
