if (cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)) {
    cuteBot.motors(30, 10)
}
if (cuteBot.tracking(cuteBot.TrackingState.L_R_line)) {
    cuteBot.motors(30, 30)
}
if (cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)) {
    cuteBot.motors(10, 30)
}
