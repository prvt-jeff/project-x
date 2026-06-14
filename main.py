def on_button_a():
    basic.show_number(input.temperature())
    if True:
        pass
input.on_button_event(Button.A, input.button_event_click(), on_button_a)
