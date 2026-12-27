input.onButtonPressed(Button.A, function () {
    basic.showNumber(Min)
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(Mid)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(Max)
})
let Mid = 0
let Max = 0
let Min = 0
Min = input.temperature()
Max = input.temperature()
basic.forever(function () {
    if (input.temperature() > Max) {
        Max = input.temperature()
    }
    if (input.temperature() < Min) {
        Min = input.temperature()
        Mid = (Max + Min) / 2
    }
})
basic.forever(function () {
    basic.showNumber(input.temperature())
    basic.clearScreen()
})
