// qzvcode attribute helpers
widget.fn.extend({
  addClass: function( value ) {
    return this.toggle(value);
  },
  removeClass: function( value ) {
    return this.clear(value);
  }
});
