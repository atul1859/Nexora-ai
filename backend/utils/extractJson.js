
// const extractJson = async (text) => {
//     if (!text) {
//         return
//     }

//     const cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim()

//     const openBracket = cleaned.indexOf('{')
//     const closeBracket = cleaned.lastIndexOf('}')
//     if (openBracket === -1 || closeBracket === -1) return null
//     const jsonString = cleaned.slice(openBracket, closeBracket + 1)
//     return JSON.parse(jsonString)
// }

// export default extractJson

const extractJson = (text) => {
    if (!text) return null

    const start = text.indexOf('{')
    const end = text.lastIndexOf('}')
    if (start === -1 || end === -1) return null

    try {
        return JSON.parse(text.slice(start, end + 1))
    } catch (error) {
        console.log('JSON parse error:', error.message)
        return null // lets the controller retry
    }
}

export default extractJson