module.exports = function (firstName,lastName) {
    this.firtname = firstName;
    this.lastName = lastName;
    this.fullName = function () {
        return this.firtname + '' + this.lastName;    }
};
