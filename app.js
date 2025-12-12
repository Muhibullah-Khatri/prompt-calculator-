var num1= Number(prompt(`Enter first number`))
var num2= Number(prompt(`Enter second number`))
var opt=prompt(`Select operator(+, -, *,/)`)

if (opt === "+"){
    alert(`${num1} + ${num2} = ${num1 + num2}`)
} else if (opt === "-"){
    alert(`${num1} - ${num2} = ${num1 - num2}`)
} else if (opt === "*"){
    alert(`${num1} x ${num2} = ${num1 * num2}`)
} else if (opt === "/"){
    alert(`${num1} / ${num2} = ${num1 / num2}`)
}