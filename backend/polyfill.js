BigInt.prototype.toJSON = function () {
  const asNumber = Number(this)
  return Number.isSafeInteger(asNumber) ? asNumber : this.toString()
}
