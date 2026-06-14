input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(input.temperature())
    if (input.temperature() == 90) {
        basic.setLedColors(0xff0000, 0xff0000, 0xff0000)
        basic.pause(360000)
        basic.setLedColors(0x00ff00, 0x00ff00, 0x00ff00)
        music.play(music.stringPlayable("C5 - C5 - C5 - C5 - ", 150), music.PlaybackMode.LoopingInBackground)
        music.play(music.stringPlayable("- B - B - B - B ", 150), music.PlaybackMode.LoopingInBackground)
        if (input.temperature() < 62) {
            basic.setLedColors(0xff0000, 0xff0000, 0xff0000)
            basic.showString("Temperatur zu Niedrig ")
        }
    }
})
input.onButtonEvent(Button.AB, input.buttonEventClick(), function () {
    music.stopMelody(MelodyStopOptions.All)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.showNumber(input.temperature())
    if (input.temperature() == 100) {
        basic.setLedColors(0xff0000, 0xff0000, 0xff0000)
        basic.pause(600000)
        basic.setLedColors(0x00ff00, 0x00ff00, 0x00ff00)
        music.play(music.stringPlayable("C5 - C5 - C5 - C5 - ", 150), music.PlaybackMode.LoopingInBackground)
        music.play(music.stringPlayable("- B - B - B - B ", 150), music.PlaybackMode.LoopingInBackground)
    }
    if (input.temperature() < 62) {
        basic.setLedColors(0xff0000, 0xff0000, 0xff0000)
        basic.showString("Temperatur zu Niedrig ")
    }
})
