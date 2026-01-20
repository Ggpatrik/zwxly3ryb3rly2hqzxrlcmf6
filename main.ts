let ZWxlY3Ryb3RlY2hqZXRlcmF6 = TM1637.create(
DigitalPin.P1,
DigitalPin.P2,
7,
4
)
basic.forever(function () {
    ZWxlY3Ryb3RlY2hqZXRlcmF6.showNumber(1666)
})
