window.TimeSpan = class TimeSpan {
  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromYears(value) {
    return new TimeSpan(new Decimal(value).times(31536e6));
  }

  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromDays(value) {
    return new TimeSpan(new Decimal(value).times(864e5));
  }

  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromHours(value) {
    return new TimeSpan(new Decimal(value).times(36e5));
  }

  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromMinutes(value) {
    return new TimeSpan(new Decimal(value).times(6e4));
  }

  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromSeconds(value) {
    return new TimeSpan(new Decimal(value).times(1e3));
  }

  /**
   * @param {Decimal} value
   * @returns {TimeSpan}
   */
  static fromMilliseconds(value) {
    return new TimeSpan(value);
  }

  /**
   * @param {Decimal} ms
   */
  constructor(ms) {
    Guard.isDecimal(ms, "Value 'ms' must be a decimal");
    this._ms = ms;
  }

  /**
   * @param {TimeSpan} other
   */
  copyFrom(other) {
    Guard.isTimeSpan(other);
    this._ms = other._ms;
  }

  /**
   * @param {Decimal} ms
   */
  setFrom(ms) {
    Guard.isDecimal(ms);
    this._ms = Decimal.fromDecimal(ms);
  }

  get universes() {
    return Decimal.floor(this.totalUniverses)
  }

  /**
   * @returns {Decimal}
   */
  get years() {
    return Decimal.floor(this.totalYears);
  }

  /**
   * @returns {Decimal}
   */
  get days() {
    return Decimal.floor(this.totalDays.sub(this.totalDays.div(365).floor().times(365)));
  }

  /**
   * @returns {Decimal}
   */
  get hours() {
    return Decimal.floor(this.totalHours.sub(this.totalHours.div(24).floor().times(24)));
  }

  /**
   * @returns {Decimal}
   */
  get minutes() {
    return Decimal.floor(this.totalMinutes.sub(this.totalMinutes.div(60).floor().times(60)));
  }

  /**
   * @returns {Decimal}
   */
  get seconds() {
    return Decimal.floor(this.totalSeconds.sub(this.totalSeconds.div(60).floor().times(60)));
  }

  /**
   * @returns {Decimal}
   */
  get milliseconds() {
    return Decimal.floor(this.totalMilliseconds.sub(this.totalMilliseconds.div(1e3).floor().times(1e3)));
  }

  /**
   * @returns {Decimal}
   */
  get microseconds() {
    return Decimal.floor(this.totalMicroseconds.sub(this.totalMicroseconds.div(1e3).floor().times(1e3)));
  }

  /**
   * @returns {Decimal}
   */
  get nanoseconds() {
    return Decimal.floor(this.totalNanoseconds.sub(this.totalNanoseconds.div(1e3).floor().times(1e3)));
  }

  get picoseconds() {
    return Decimal.floor(this.totalPicoseconds.sub(this.totalPicoseconds.div(1e3).floor().times(1e3)));
  }

  get femtoseconds() {
    return Decimal.floor(this.totalFemtoseconds.sub(this.totalFemtoseconds.div(1e3).floor().times(1e3)));
  }

  get attoseconds() {
    return Decimal.floor(this.totalAttoseconds.sub(this.totalAttoseconds.div(1e3).floor().times(1e3)));
  }

  get zeptoseconds() {
    return Decimal.floor(this.totalZeptoseconds.sub(this.totalZeptoseconds.div(1e3).floor().times(1e3)));
  }

  get yoctoseconds() {
    return Decimal.floor(this.totalYoctoseconds.sub(this.totalYoctoseconds.div(1e3).floor().times(1e3)));
  }

  get rontoseconds() {
    return Decimal.floor(this.totalRontoseconds.sub(this.totalRontoseconds.div(1e3).floor().times(1e3)));
  }

  get quectoseconds() {
    return Decimal.floor(this.totalQuectoseconds.sub(this.totalQuectoseconds.div(1e3).floor().times(1e3)));
  }

  /**
   * @returns {Decimal}
   */
  get planckTimes() {
    return Decimal.floor(this.totalPlanckTimes.sub(this.totalPlanckTimes.div(5.3912476e44).floor().times(5.3912476e44)));
  }

  get totalUniverses() {
    return this._ms.div(31536e6 * 13.81e9);
  }

  /**
   * @returns {Decimal}
   */
  get totalYears() {
    return this._ms.div(31536e6);
  }

  /**
   * @returns {Decimal}
   */
  get totalDays() {
    return this._ms.div(864e5);
  }

  /**
   * @returns {Decimal}
   */
  get totalHours() {
    return this._ms.div(36e5);
  }

  /**
   * @returns {Decimal}
   */
  get totalMinutes() {
    return this._ms.div(6e4);
  }

  /**
   * @returns {Decimal}
   */
  get totalSeconds() {
    return this._ms.div(1e3);
  }

  /**
   * @returns {Decimal}
   */
  get totalMilliseconds() {
    return this._ms;
  }

  /**
   * @returns {Decimal}
   */
  get totalMicroseconds() {
    return this._ms.mul(1e3);
  }

  /**
   * @returns {Decimal}
   */
  get totalNanoseconds() {
    return this._ms.mul(1e6);
  }

  /**
   * @returns {Decimal}
   */
  get totalPicoseconds() {
    return this._ms.mul(1e9);
  }

  /**
   * @returns {Decimal}
   */
  get totalFemtoseconds() {
    return this._ms.mul(1e12);
  }

  /**
   * @returns {Decimal}
   */
  get totalAttoseconds() {
    return this._ms.mul(1e15);
  }

  /**
   * @returns {Decimal}
   */
  get totalZeptoseconds() {
    return this._ms.mul(1e18);
  }

  /**
   * @returns {Decimal}
   */
  get totalYoctoseconds() {
    return this._ms.mul(1e21);
  }

  /**
   * @returns {Decimal}
   */
  get totalRontoseconds() {
    return this._ms.mul(1e24);
  }

  /**
   * @returns {Decimal}
   */
  get totalQuectoseconds() {
    return this._ms.mul(1e27);
  }

  get totalPlanckTimes() {
    return this._ms.mul(5.3912476e41);
  }

  /**
   * @param {TimeSpan} other
   * @returns {TimeSpan}
   */
  plus(other) {
    Guard.isTimeSpan(other);
    return new TimeSpan(this._ms.add(other._ms));
  }

  /**
   * @param {TimeSpan} other
   * @returns {TimeSpan}
   */
  minus(other) {
    Guard.isTimeSpan(other);
    return new TimeSpan(this._ms.sub(other._ms));
  }

  /**
   * @param {Decimal} other
   * @returns {TimeSpan}
   */
  times(other) {
    Guard.isDecimal(other);
    return new TimeSpan(this._ms.times(other));
  }

  /**
   * @param {Decimal} other
   * @returns {TimeSpan}
   */
  dividedBy(other) {
    Guard.isDecimal(other);
    return new TimeSpan(this._ms.div(other));
  }

  /**
   * @returns {String}
   */
  toString() {
    if (this.years.gt(1e6)) {
      return `${format(this.totalYears, 3, 0)} years`;
    }
    if (this.totalSeconds.gte(10)) {
      return this.toStringNoDecimals();
    }
    return this.toStringShort();
  }

  /**
   * @returns {String}
   */
  toStringNoDecimals(bypassEND = false) {
    const parts = [];
    function addCheckedComponent(value, name) {
      if (value.eq(0)) {
        return;
      }
      addComponent(value, name);
    }
    function addComponent(value, name) {
      parts.push(value.eq(1) ? `${formatInt(value, bypassEND)} ${name}` : `${formatInt(value, bypassEND)} ${name}s`);
    }
    addCheckedComponent(this.years, "year");
    addCheckedComponent(this.days, "day");
    addCheckedComponent(this.hours, "hour");
    addCheckedComponent(this.minutes, "minute");
    addCheckedComponent(this.seconds, "second");
    // Join with commas and 'and' in the end.
    if (parts.length === 0) return `${formatInt(0)} seconds`;
    return [parts.slice(0, -1).join(", "), parts.slice(-1)[0]].join(parts.length < 2 ? "" : " and ");
  }

  /**
   * Note: For speedruns, we give 3 digits of hours on HMS formatting, a decimal point on seconds, and
   *  suppress END formatting on the speedrun record tabs
   * @param {boolean} useHMS If true, will display times as HH:MM:SS in between a minute and 100 hours.
   * @param {boolean} bypassEND Supress END formatting
   * @returns {String}
   */
  toStringShort(useHMS = true, isSpeedrun = false, bypassEND = false) {
    // Probably not worth the trouble of importing the isEND function from formatting since this accomplishes the same
    // thing; we do however need this to prevent strings like "02:32" from showing up though
    if (format(0) === "END" && !bypassEND) return "END";

    const totalSeconds = this.totalSeconds;
    if (totalSeconds.lt(5.3912476e-47) && totalSeconds.neq(0)) {
      const tP = totalSeconds.mul(5.3912476e44);
      if (Number.isFinite(tP.exponent)) return `${format(tP.mantissa, 0, 3)}e${format(tP.exponent)} tP`;
      return `${tP.toString()} tP`;
    }
    if (totalSeconds.lt(1e-30)) {
      return `${format(this.totalPlanckTimes, 2, 2, bypassEND)} tP`;
    }
    if (totalSeconds.lt(1e-27)) {
      return `${format(this.totalQuectoseconds, 0, 1, bypassEND)} qs`;
    }
    if (totalSeconds.lt(1e-24)) {
      return `${format(this.totalRontoseconds, 0, 1, bypassEND)} rs`;
    }
    if (totalSeconds.lt(1e-21)) {
      return `${format(this.totalYoctoseconds, 0, 1, bypassEND)} ys`;
    }
    if (totalSeconds.lt(1e-18)) {
      return `${format(this.totalZeptoseconds, 0, 1, bypassEND)} zs`;
    }
    if (totalSeconds.lt(1e-15)) {
      return `${format(this.totalAttoseconds, 0, 1, bypassEND)} as`;
    }
    if (totalSeconds.lt(1e-12)) {
      return `${format(this.totalFemtoseconds, 0, 1, bypassEND)} fs`;
    }
    if (totalSeconds.lt(1e-9)) {
      return `${format(this.totalPicoseconds, 0, 1, bypassEND)} ps`;
    }
    if (totalSeconds.lt(1e-6)) {
      return `${format(this.totalNanoseconds, 0, 1, bypassEND)} ns`;
    }
    if (totalSeconds.lt(1e-3)) {
      return `${format(this.totalMicroseconds, 0, 1, bypassEND)} μs`;
    }
    if (totalSeconds.lt(1)) {
      // This catches all the cases when totalSeconds is less than 1 but not
      // between 5e-7 and 1e-3. This includes two types of cases:
      // (1) those less than or equal to 5e-7, which most notations will format as 0
      // (the most notable case of this kind is 0 itself).
      // (2) those greater than or equal to 1e-3, which will be formatted with default settings
      // (for most notations, rounding to the nearest integer number of milliseconds)
      return `${format(totalSeconds.times(1000), 0, 1, bypassEND)} ms`;
    }
    if (totalSeconds.lt(10)) {
      return `${format(totalSeconds, 0, 3, bypassEND)} seconds`;
    }
    if (totalSeconds.lt(60)) {
      return `${format(totalSeconds, 0, 2, bypassEND)} seconds`;
    }
    if (this.totalHours.lt(100) || (isSpeedrun && this.totalHours.lt(1000))) {
      if (useHMS && !Notations.current.isPainful) {
        const sec = seconds(this.seconds, this.milliseconds);
        if (Decimal.floor(this.totalHours).eq(0)) return `${formatHMS(this.minutes)}:${sec}`;
        return `${formatHMS(Decimal.floor(this.totalHours))}:${formatHMS(this.minutes)}:${sec}`;
      }
      if (this.totalMinutes.lt(60)) {
        return `${format(this.totalMinutes, 0, 2, bypassEND)} minutes`;
      }
      if (this.totalHours.lt(24)) {
        return `${format(this.totalHours, 0, 2, bypassEND)} hours`;
      }
    }
    if (this.totalDays.lt(500)) {
      return `${isSpeedrun ? this.totalDays.toFixed(2) : format(this.totalDays, 0, 2, bypassEND)} days`;
    }
    if (this.totalYears.lt(13.81e9)) {
      return `${isSpeedrun ? this.totalYears.toFixed(3) : format(this.totalYears, 3, 2, bypassEND)} years`;
    }
    return `${isSpeedrun ? this.totalUniverses.toFixed(3) : format(this.totalUniverses, 3, 2, bypassEND)} unis`;

    function formatHMS(value) {
      const s = value.toString();
      return s.length === 1 ? `0${s}` : s;
    }

    function seconds(s, ms) {
      const sec = formatHMS(s);
      return isSpeedrun ? `${sec}.${Math.floor(ms.div(100))}` : sec;
    }
  }

  toTimeEstimate() {
    const seconds = this.totalSeconds;
    if (seconds.lt(1)) return `< ${formatInt(1)} second`;
    if (seconds.gt(86400 * 365.25)) return `> ${formatInt(1)} year`;
    return this.toStringShort();
  }

  static get zero() {
    return new TimeSpan(new Decimal("0"));
  }

  static get maxValue() {
    return new TimeSpan(DC.BEMAX);
  }

  static get minValue() {
    return new TimeSpan(new Decimal(1).div(DC.BEMAX));
  }
};

const Guard = {
  isDefined(value, message) {
    if (value !== undefined) return;
    if (message) throw message;
    throw "Value is defined";
  },
  isDecimal(value, message) {
    if (value instanceof Decimal) return;
    if (message) throw message;
    throw "Value is not a decimal";
  },
  isTimeSpan(value, message) {
    if (value instanceof TimeSpan) return;
    if (message) throw message;
    throw "Value is not a TimeSpan";
  }
};
