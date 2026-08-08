export default () => (
  <board routingDisabled>
    <diode name="D_ZENER_VARIANT" variant="zener" schX={-2} />
    <diode name="D_STANDARD" variant="standard" schX={2} />
    <diode name="D_ZENER_BOOLEAN" zener schX={6} />
  </board>
)
