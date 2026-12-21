/*! ajv
The MIT License (MIT)

Copyright (c) 2015-2021 Evgeny Poberezkin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*! ajv-formats
MIT License

Copyright (c) 2020 Evgeny Poberezkin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var schema = {};

var ucs2length = {};

var hasRequiredUcs2length;

function requireUcs2length() {
  if (hasRequiredUcs2length) return ucs2length;
  hasRequiredUcs2length = 1;
  Object.defineProperty(ucs2length, "__esModule", { value: true });
  // https://mathiasbynens.be/notes/javascript-encoding
  // https://github.com/bestiejs/punycode.js - punycode.ucs2.decode
  function ucs2length$1(str) {
    const len = str.length;
    let length = 0;
    let pos = 0;
    let value;
    while (pos < len) {
      length++;
      value = str.charCodeAt(pos++);
      if (value >= 0xd800 && value <= 0xdbff && pos < len) {
        // high surrogate, and there is a next character
        value = str.charCodeAt(pos);
        if ((value & 0xfc00) === 0xdc00) pos++; // low surrogate
      }
    }
    return length;
  }
  ucs2length.default = ucs2length$1;
  ucs2length$1.code = 'require("ajv/dist/runtime/ucs2length").default';

  return ucs2length;
}

var formats = {};

var hasRequiredFormats;

function requireFormats() {
  if (hasRequiredFormats) return formats;
  hasRequiredFormats = 1;
  (function (exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatNames = exports.fastFormats = exports.fullFormats = void 0;
    function fmtDef(validate, compare) {
      return { validate, compare };
    }
    exports.fullFormats = {
      // date: http://tools.ietf.org/html/rfc3339#section-5.6
      date: fmtDef(date, compareDate),
      // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
      time: fmtDef(getTime(true), compareTime),
      "date-time": fmtDef(getDateTime(true), compareDateTime),
      "iso-time": fmtDef(getTime(), compareIsoTime),
      "iso-date-time": fmtDef(getDateTime(), compareIsoDateTime),
      // duration: https://tools.ietf.org/html/rfc3339#appendix-A
      duration:
        /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
      uri,
      "uri-reference":
        /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
      // uri-template: https://tools.ietf.org/html/rfc6570
      "uri-template":
        /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
      // For the source: https://gist.github.com/dperini/729294
      // For test cases: https://mathiasbynens.be/demo/url-regex
      url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
      email:
        /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
      hostname:
        /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
      // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
      ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
      ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
      regex,
      // uuid: http://tools.ietf.org/html/rfc4122
      uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
      // JSON-pointer: https://tools.ietf.org/html/rfc6901
      // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
      "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
      "json-pointer-uri-fragment":
        /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
      // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
      "relative-json-pointer":
        /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
      // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
      // byte: https://github.com/miguelmota/is-base64
      byte,
      // signed 32 bit integer
      int32: { type: "number", validate: validateInt32 },
      // signed 64 bit integer
      int64: { type: "number", validate: validateInt64 },
      // C-type float
      float: { type: "number", validate: validateNumber },
      // C-type double
      double: { type: "number", validate: validateNumber },
      // hint to the UI to hide input strings
      password: true,
      // unchecked string payload
      binary: true,
    };
    exports.fastFormats = {
      ...exports.fullFormats,
      date: fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, compareDate),
      time: fmtDef(
        /^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
        compareTime,
      ),
      "date-time": fmtDef(
        /^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i,
        compareDateTime,
      ),
      "iso-time": fmtDef(
        /^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
        compareIsoTime,
      ),
      "iso-date-time": fmtDef(
        /^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i,
        compareIsoDateTime,
      ),
      // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
      uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
      "uri-reference":
        /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
      // email (sources from jsen validator):
      // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
      // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
      email:
        /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    };
    exports.formatNames = Object.keys(exports.fullFormats);
    function isLeapYear(year) {
      // https://tools.ietf.org/html/rfc3339#appendix-C
      return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }
    const DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
    const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date(str) {
      // full-date from http://tools.ietf.org/html/rfc3339#section-5.6
      const matches = DATE.exec(str);
      if (!matches) return false;
      const year = +matches[1];
      const month = +matches[2];
      const day = +matches[3];
      return (
        month >= 1 &&
        month <= 12 &&
        day >= 1 &&
        day <= (month === 2 && isLeapYear(year) ? 29 : DAYS[month])
      );
    }
    function compareDate(d1, d2) {
      if (!(d1 && d2)) return undefined;
      if (d1 > d2) return 1;
      if (d1 < d2) return -1;
      return 0;
    }
    const TIME =
      /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
    function getTime(strictTimeZone) {
      return function time(str) {
        const matches = TIME.exec(str);
        if (!matches) return false;
        const hr = +matches[1];
        const min = +matches[2];
        const sec = +matches[3];
        const tz = matches[4];
        const tzSign = matches[5] === "-" ? -1 : 1;
        const tzH = +(matches[6] || 0);
        const tzM = +(matches[7] || 0);
        if (tzH > 23 || tzM > 59 || (strictTimeZone && !tz)) return false;
        if (hr <= 23 && min <= 59 && sec < 60) return true;
        // leap second
        const utcMin = min - tzM * tzSign;
        const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
        return (
          (utcHr === 23 || utcHr === -1) &&
          (utcMin === 59 || utcMin === -1) &&
          sec < 61
        );
      };
    }
    function compareTime(s1, s2) {
      if (!(s1 && s2)) return undefined;
      const t1 = new Date("2020-01-01T" + s1).valueOf();
      const t2 = new Date("2020-01-01T" + s2).valueOf();
      if (!(t1 && t2)) return undefined;
      return t1 - t2;
    }
    function compareIsoTime(t1, t2) {
      if (!(t1 && t2)) return undefined;
      const a1 = TIME.exec(t1);
      const a2 = TIME.exec(t2);
      if (!(a1 && a2)) return undefined;
      t1 = a1[1] + a1[2] + a1[3];
      t2 = a2[1] + a2[2] + a2[3];
      if (t1 > t2) return 1;
      if (t1 < t2) return -1;
      return 0;
    }
    const DATE_TIME_SEPARATOR = /t|\s/i;
    function getDateTime(strictTimeZone) {
      const time = getTime(strictTimeZone);
      return function date_time(str) {
        // http://tools.ietf.org/html/rfc3339#section-5.6
        const dateTime = str.split(DATE_TIME_SEPARATOR);
        return dateTime.length === 2 && date(dateTime[0]) && time(dateTime[1]);
      };
    }
    function compareDateTime(dt1, dt2) {
      if (!(dt1 && dt2)) return undefined;
      const d1 = new Date(dt1).valueOf();
      const d2 = new Date(dt2).valueOf();
      if (!(d1 && d2)) return undefined;
      return d1 - d2;
    }
    function compareIsoDateTime(dt1, dt2) {
      if (!(dt1 && dt2)) return undefined;
      const [d1, t1] = dt1.split(DATE_TIME_SEPARATOR);
      const [d2, t2] = dt2.split(DATE_TIME_SEPARATOR);
      const res = compareDate(d1, d2);
      if (res === undefined) return undefined;
      return res || compareTime(t1, t2);
    }
    const NOT_URI_FRAGMENT = /\/|:/;
    const URI =
      /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
    function uri(str) {
      // http://jmrware.com/articles/2009/uri_regexp/URI_regex.html + optional protocol + required "."
      return NOT_URI_FRAGMENT.test(str) && URI.test(str);
    }
    const BYTE =
      /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
    function byte(str) {
      BYTE.lastIndex = 0;
      return BYTE.test(str);
    }
    const MIN_INT32 = -2147483648;
    const MAX_INT32 = 2 ** 31 - 1;
    function validateInt32(value) {
      return (
        Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32
      );
    }
    function validateInt64(value) {
      // JSON and javascript max Int is 2**53, so any int that passes isInteger is valid for Int64
      return Number.isInteger(value);
    }
    function validateNumber() {
      return true;
    }
    const Z_ANCHOR = /[^\\]\\Z/;
    function regex(str) {
      if (Z_ANCHOR.test(str)) return false;
      try {
        new RegExp(str);
        return true;
      } catch (e) {
        return false;
      }
    }
  })(formats);
  return formats;
}

var hasRequiredSchema;

function requireSchema() {
  if (hasRequiredSchema) return schema;
  hasRequiredSchema = 1;
  schema.matchesSchema = validate52;
  const schema19 = {
    properties: {
      schemaVersion: { const: "1.0.0" },
      project: {
        type: "string",
        minLength: 1,
        maxLength: 400,
        pattern: "^[A-Za-z0-9_.:-]+$",
      },
      projectUrl: {
        type: "string",
        minLength: 1,
        maxLength: 1200,
        pattern:
          "^https://sonarcloud\\.io/project/overview\\?id=[A-Za-z0-9_.:%-]+$",
      },
      taskId: { $ref: "#/$defs/identifier" },
      analysisId: { $ref: "#/$defs/identifier" },
      exportedAt: { $ref: "#/$defs/timestamp" },
      defaultBranch: { $ref: "#/$defs/branchName" },
      branch: { $ref: "#/$defs/branchName" },
      pullRequest: { $ref: "#/$defs/prNumber" },
      commit: { $ref: "#/$defs/sha" },
      shaSource: {
        type: "string",
        enum: ["github.sha", "github.event.pull_request.head.sha"],
      },
      checkoutSha: { $ref: "#/$defs/sha" },
      observedRevision: { $ref: "#/$defs/sha" },
      verificationMethod: {
        type: "string",
        enum: ["analysis-id", "pr-head-and-date"],
      },
      analysisDate: { $ref: "#/$defs/timestamp" },
      qualityGate: { $ref: "#/$defs/qualityGate" },
      measures: { type: "array", items: { $ref: "#/$defs/measure" } },
      issues: { type: "array", items: { $ref: "#/$defs/issue" } },
      hotspots: { type: ["array", "null"], items: { $ref: "#/$defs/hotspot" } },
      sections: {
        type: "object",
        additionalProperties: false,
        properties: {
          measures: { $ref: "#/$defs/complete" },
          issues: { $ref: "#/$defs/complete" },
          hotspots: {
            oneOf: [
              { $ref: "#/$defs/complete" },
              { $ref: "#/$defs/unavailable" },
            ],
          },
        },
        required: ["measures", "issues", "hotspots"],
      },
    },
  };
  const func0 = Object.prototype.hasOwnProperty;
  const func65 = /*@__PURE__*/ requireUcs2length().default;
  const pattern3 = new RegExp("^[^\\s\\u0000-\\u001f\\u007f]+$", "u");

  function validate53(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate53.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 255) {
          validate53.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 255 },
              message: "must NOT have more than 255 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate53.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern3.test(data)) {
              validate53.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[^\\s\\u0000-\\u001f\\u007f]+$" },
                  message:
                    'must match pattern "' +
                    "^[^\\s\\u0000-\\u001f\\u007f]+$" +
                    '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate53.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate53.errors = vErrors;
    return errors === 0;
  }
  validate53.evaluated = { dynamicProps: false, dynamicItems: false };
  const pattern4 = new RegExp("^[1-9][0-9]*$", "u");

  function validate55(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate55.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 16) {
          validate55.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 16 },
              message: "must NOT have more than 16 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate55.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern4.test(data)) {
              validate55.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[1-9][0-9]*$" },
                  message: 'must match pattern "' + "^[1-9][0-9]*$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate55.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate55.errors = vErrors;
    return errors === 0;
  }
  validate55.evaluated = { dynamicProps: false, dynamicItems: false };
  const pattern5 = new RegExp("^[0-9a-f]{40}$", "u");

  function validate57(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate57.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 40) {
          validate57.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 40 },
              message: "must NOT have more than 40 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate57.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern5.test(data)) {
              validate57.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[0-9a-f]{40}$" },
                  message: 'must match pattern "' + "^[0-9a-f]{40}$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate57.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate57.errors = vErrors;
    return errors === 0;
  }
  validate57.evaluated = { dynamicProps: false, dynamicItems: false };
  const formats0 = requireFormats().fullFormats["date-time"];

  function validate59(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate59.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      {
        if (typeof data === "string") {
          if (func65(data) > 64) {
            validate59.errors = [
              {
                instancePath,
                schemaPath: "#/maxLength",
                keyword: "maxLength",
                params: { limit: 64 },
                message: "must NOT have more than 64 characters",
              },
            ];
            return false;
          } else {
            if (func65(data) < 1) {
              validate59.errors = [
                {
                  instancePath,
                  schemaPath: "#/minLength",
                  keyword: "minLength",
                  params: { limit: 1 },
                  message: "must NOT have fewer than 1 characters",
                },
              ];
              return false;
            } else {
              if (!formats0.validate(data)) {
                validate59.errors = [
                  {
                    instancePath,
                    schemaPath: "#/format",
                    keyword: "format",
                    params: { format: "date-time" },
                    message: 'must match format "' + "date-time" + '"',
                  },
                ];
                return false;
              }
            }
          }
        } else {
          validate59.errors = [
            {
              instancePath,
              schemaPath: "#/type",
              keyword: "type",
              params: { type: "string" },
              message: "must be string",
            },
          ];
          return false;
        }
      }
    }
    validate59.errors = vErrors;
    return errors === 0;
  }
  validate59.evaluated = { dynamicProps: false, dynamicItems: false };

  function validate61(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate61.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status")) ||
          ((data.reason === undefined || !func0.call(data, "reason")) &&
            (missing0 = "reason"))
        ) {
          validate61.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          for (const key0 of Object.keys(data)) {
            if (!(key0 === "status" || key0 === "reason")) {
              validate61.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          {
            if (data.status !== undefined && func0.call(data, "status")) {
              const _errs2 = errors;
              if ("unavailable" !== data.status) {
                validate61.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/const",
                    keyword: "const",
                    params: { allowedValue: "unavailable" },
                    message: "must be equal to constant",
                  },
                ];
                return false;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.reason !== undefined && func0.call(data, "reason")) {
                const _errs3 = errors;
                if ("scope-not-verified" !== data.reason) {
                  validate61.errors = [
                    {
                      instancePath: instancePath + "/reason",
                      schemaPath: "#/properties/reason/const",
                      keyword: "const",
                      params: { allowedValue: "scope-not-verified" },
                      message: "must be equal to constant",
                    },
                  ];
                  return false;
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
            }
          }
        }
      } else {
        validate61.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate61.errors = vErrors;
    return errors === 0;
  }
  validate61.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate63(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate63.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status")) ||
          ((data.total === undefined || !func0.call(data, "total")) &&
            (missing0 = "total"))
        ) {
          validate63.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          for (const key0 of Object.keys(data)) {
            if (!(key0 === "status" || key0 === "total")) {
              validate63.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          {
            if (data.status !== undefined && func0.call(data, "status")) {
              const _errs2 = errors;
              if ("complete" !== data.status) {
                validate63.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/const",
                    keyword: "const",
                    params: { allowedValue: "complete" },
                    message: "must be equal to constant",
                  },
                ];
                return false;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.total !== undefined && func0.call(data, "total")) {
                let data1 = data.total;
                const _errs3 = errors;
                if (!(
                  typeof data1 == "number" &&
                  !(data1 % 1) &&
                  !isNaN(data1) &&
                  isFinite(data1)
                )) {
                  validate63.errors = [
                    {
                      instancePath: instancePath + "/total",
                      schemaPath: "#/properties/total/type",
                      keyword: "type",
                      params: { type: "integer" },
                      message: "must be integer",
                    },
                  ];
                  return false;
                }
                {
                  if (typeof data1 == "number" && isFinite(data1)) {
                    if (data1 > 9007199254740991 || isNaN(data1)) {
                      validate63.errors = [
                        {
                          instancePath: instancePath + "/total",
                          schemaPath: "#/properties/total/maximum",
                          keyword: "maximum",
                          params: { comparison: "<=", limit: 9007199254740991 },
                          message: "must be <= 9007199254740991",
                        },
                      ];
                      return false;
                    } else {
                      if (data1 < 0 || isNaN(data1)) {
                        validate63.errors = [
                          {
                            instancePath: instancePath + "/total",
                            schemaPath: "#/properties/total/minimum",
                            keyword: "minimum",
                            params: { comparison: ">=", limit: 0 },
                            message: "must be >= 0",
                          },
                        ];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
            }
          }
        }
      } else {
        validate63.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate63.errors = vErrors;
    return errors === 0;
  }
  validate63.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };
  const pattern8 = new RegExp("^[a-zA-Z0-9_-]+$", "u");

  function validate65(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate65.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 256) {
          validate65.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 256 },
              message: "must NOT have more than 256 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate65.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern8.test(data)) {
              validate65.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[a-zA-Z0-9_-]+$" },
                  message: 'must match pattern "' + "^[a-zA-Z0-9_-]+$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate65.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate65.errors = vErrors;
    return errors === 0;
  }
  validate65.evaluated = { dynamicProps: false, dynamicItems: false };

  const schema27 = {
    properties: { status: { enum: ["OK", "WARN", "ERROR", "NONE"] } },
  };
  const schema28 = {
    properties: {
      status: { enum: ["OK", "WARN", "ERROR", "NO_VALUE"] },
      comparator: { enum: ["GT", "LT", "EQ", "NE"] },
    },
  };
  const pattern9 = new RegExp("^[a-zA-Z0-9_]+$", "u");

  function validate78(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate78.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 128) {
          validate78.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 128 },
              message: "must NOT have more than 128 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate78.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern9.test(data)) {
              validate78.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[a-zA-Z0-9_]+$" },
                  message: 'must match pattern "' + "^[a-zA-Z0-9_]+$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate78.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate78.errors = vErrors;
    return errors === 0;
  }
  validate78.evaluated = { dynamicProps: false, dynamicItems: false };

  function validate80(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate80.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (!(
      typeof data == "number" &&
      !(data % 1) &&
      !isNaN(data) &&
      isFinite(data)
    )) {
      validate80.errors = [
        {
          instancePath,
          schemaPath: "#/type",
          keyword: "type",
          params: { type: "integer" },
          message: "must be integer",
        },
      ];
      return false;
    }
    {
      if (typeof data == "number" && isFinite(data)) {
        if (data > 9007199254740991 || isNaN(data)) {
          validate80.errors = [
            {
              instancePath,
              schemaPath: "#/maximum",
              keyword: "maximum",
              params: { comparison: "<=", limit: 9007199254740991 },
              message: "must be <= 9007199254740991",
            },
          ];
          return false;
        } else {
          if (data < 1 || isNaN(data)) {
            validate80.errors = [
              {
                instancePath,
                schemaPath: "#/minimum",
                keyword: "minimum",
                params: { comparison: ">=", limit: 1 },
                message: "must be >= 1",
              },
            ];
            return false;
          }
        }
      }
    }
    validate80.errors = vErrors;
    return errors === 0;
  }
  validate80.evaluated = { dynamicProps: false, dynamicItems: false };

  function validate77(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate77.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status")) ||
          ((data.metricKey === undefined || !func0.call(data, "metricKey")) &&
            (missing0 = "metricKey"))
        ) {
          validate77.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(
              key0 === "status" ||
              key0 === "metricKey" ||
              key0 === "comparator" ||
              key0 === "periodIndex" ||
              key0 === "errorThreshold" ||
              key0 === "actualValue"
            )) {
              validate77.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.status !== undefined && func0.call(data, "status")) {
              let data0 = data.status;
              const _errs2 = errors;
              if (typeof data0 !== "string") {
                validate77.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/type",
                    keyword: "type",
                    params: { type: "string" },
                    message: "must be string",
                  },
                ];
                return false;
              }
              if (!(
                data0 === "OK" ||
                data0 === "WARN" ||
                data0 === "ERROR" ||
                data0 === "NO_VALUE"
              )) {
                validate77.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/enum",
                    keyword: "enum",
                    params: { allowedValues: schema28.properties.status.enum },
                    message: "must be equal to one of the allowed values",
                  },
                ];
                return false;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (
                data.metricKey !== undefined &&
                func0.call(data, "metricKey")
              ) {
                const _errs4 = errors;
                if (
                  !validate78(data.metricKey, {
                    instancePath: instancePath + "/metricKey",
                    parentData: data,
                    parentDataProperty: "metricKey",
                    rootData,
                    dynamicAnchors,
                  })
                ) {
                  vErrors =
                    vErrors === null
                      ? validate78.errors
                      : vErrors.concat(validate78.errors);
                  errors = vErrors.length;
                }
                var valid0 = _errs4 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (
                  data.comparator !== undefined &&
                  func0.call(data, "comparator")
                ) {
                  let data2 = data.comparator;
                  const _errs5 = errors;
                  if (typeof data2 !== "string") {
                    validate77.errors = [
                      {
                        instancePath: instancePath + "/comparator",
                        schemaPath: "#/properties/comparator/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                  if (!(
                    data2 === "GT" ||
                    data2 === "LT" ||
                    data2 === "EQ" ||
                    data2 === "NE"
                  )) {
                    validate77.errors = [
                      {
                        instancePath: instancePath + "/comparator",
                        schemaPath: "#/properties/comparator/enum",
                        keyword: "enum",
                        params: {
                          allowedValues: schema28.properties.comparator.enum,
                        },
                        message: "must be equal to one of the allowed values",
                      },
                    ];
                    return false;
                  }
                  var valid0 = _errs5 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (
                    data.periodIndex !== undefined &&
                    func0.call(data, "periodIndex")
                  ) {
                    const _errs7 = errors;
                    if (
                      !validate80(data.periodIndex, {
                        instancePath: instancePath + "/periodIndex",
                        parentData: data,
                        parentDataProperty: "periodIndex",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate80.errors
                          : vErrors.concat(validate80.errors);
                      errors = vErrors.length;
                    }
                    var valid0 = _errs7 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (
                      data.errorThreshold !== undefined &&
                      func0.call(data, "errorThreshold")
                    ) {
                      let data4 = data.errorThreshold;
                      const _errs8 = errors;
                      if (errors === _errs8) {
                        if (typeof data4 === "string") {
                          if (func65(data4) > 256) {
                            validate77.errors = [
                              {
                                instancePath: instancePath + "/errorThreshold",
                                schemaPath:
                                  "#/properties/errorThreshold/maxLength",
                                keyword: "maxLength",
                                params: { limit: 256 },
                                message:
                                  "must NOT have more than 256 characters",
                              },
                            ];
                            return false;
                          } else {
                            if (func65(data4) < 1) {
                              validate77.errors = [
                                {
                                  instancePath:
                                    instancePath + "/errorThreshold",
                                  schemaPath:
                                    "#/properties/errorThreshold/minLength",
                                  keyword: "minLength",
                                  params: { limit: 1 },
                                  message:
                                    "must NOT have fewer than 1 characters",
                                },
                              ];
                              return false;
                            }
                          }
                        } else {
                          validate77.errors = [
                            {
                              instancePath: instancePath + "/errorThreshold",
                              schemaPath: "#/properties/errorThreshold/type",
                              keyword: "type",
                              params: { type: "string" },
                              message: "must be string",
                            },
                          ];
                          return false;
                        }
                      }
                      var valid0 = _errs8 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (
                        data.actualValue !== undefined &&
                        func0.call(data, "actualValue")
                      ) {
                        let data5 = data.actualValue;
                        const _errs10 = errors;
                        if (errors === _errs10) {
                          if (typeof data5 === "string") {
                            if (func65(data5) > 256) {
                              validate77.errors = [
                                {
                                  instancePath: instancePath + "/actualValue",
                                  schemaPath:
                                    "#/properties/actualValue/maxLength",
                                  keyword: "maxLength",
                                  params: { limit: 256 },
                                  message:
                                    "must NOT have more than 256 characters",
                                },
                              ];
                              return false;
                            } else {
                              if (func65(data5) < 1) {
                                validate77.errors = [
                                  {
                                    instancePath: instancePath + "/actualValue",
                                    schemaPath:
                                      "#/properties/actualValue/minLength",
                                    keyword: "minLength",
                                    params: { limit: 1 },
                                    message:
                                      "must NOT have fewer than 1 characters",
                                  },
                                ];
                                return false;
                              }
                            }
                          } else {
                            validate77.errors = [
                              {
                                instancePath: instancePath + "/actualValue",
                                schemaPath: "#/properties/actualValue/type",
                                keyword: "type",
                                params: { type: "string" },
                                message: "must be string",
                              },
                            ];
                            return false;
                          }
                        }
                        var valid0 = _errs10 === errors;
                      } else {
                        var valid0 = true;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        validate77.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate77.errors = vErrors;
    return errors === 0;
  }
  validate77.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate83(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate83.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          (data.index === undefined || !func0.call(data, "index")) &&
          (missing0 = "index")
        ) {
          validate83.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(
              key0 === "index" ||
              key0 === "mode" ||
              key0 === "date" ||
              key0 === "parameter"
            )) {
              validate83.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.index !== undefined && func0.call(data, "index")) {
              const _errs2 = errors;
              if (
                !validate80(data.index, {
                  instancePath: instancePath + "/index",
                  parentData: data,
                  parentDataProperty: "index",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate80.errors
                    : vErrors.concat(validate80.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.mode !== undefined && func0.call(data, "mode")) {
                let data1 = data.mode;
                const _errs3 = errors;
                if (errors === _errs3) {
                  if (typeof data1 === "string") {
                    if (func65(data1) > 100) {
                      validate83.errors = [
                        {
                          instancePath: instancePath + "/mode",
                          schemaPath: "#/properties/mode/maxLength",
                          keyword: "maxLength",
                          params: { limit: 100 },
                          message: "must NOT have more than 100 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data1) < 1) {
                        validate83.errors = [
                          {
                            instancePath: instancePath + "/mode",
                            schemaPath: "#/properties/mode/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      }
                    }
                  } else {
                    validate83.errors = [
                      {
                        instancePath: instancePath + "/mode",
                        schemaPath: "#/properties/mode/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.date !== undefined && func0.call(data, "date")) {
                  const _errs5 = errors;
                  if (
                    !validate59(data.date, {
                      instancePath: instancePath + "/date",
                      parentData: data,
                      parentDataProperty: "date",
                      rootData,
                      dynamicAnchors,
                    })
                  ) {
                    vErrors =
                      vErrors === null
                        ? validate59.errors
                        : vErrors.concat(validate59.errors);
                    errors = vErrors.length;
                  }
                  var valid0 = _errs5 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (
                    data.parameter !== undefined &&
                    func0.call(data, "parameter")
                  ) {
                    let data3 = data.parameter;
                    const _errs6 = errors;
                    if (errors === _errs6) {
                      if (typeof data3 === "string") {
                        if (func65(data3) > 256) {
                          validate83.errors = [
                            {
                              instancePath: instancePath + "/parameter",
                              schemaPath: "#/properties/parameter/maxLength",
                              keyword: "maxLength",
                              params: { limit: 256 },
                              message: "must NOT have more than 256 characters",
                            },
                          ];
                          return false;
                        } else {
                          if (func65(data3) < 1) {
                            validate83.errors = [
                              {
                                instancePath: instancePath + "/parameter",
                                schemaPath: "#/properties/parameter/minLength",
                                keyword: "minLength",
                                params: { limit: 1 },
                                message:
                                  "must NOT have fewer than 1 characters",
                              },
                            ];
                            return false;
                          }
                        }
                      } else {
                        validate83.errors = [
                          {
                            instancePath: instancePath + "/parameter",
                            schemaPath: "#/properties/parameter/type",
                            keyword: "type",
                            params: { type: "string" },
                            message: "must be string",
                          },
                        ];
                        return false;
                      }
                    }
                    var valid0 = _errs6 === errors;
                  } else {
                    var valid0 = true;
                  }
                }
              }
            }
          }
        }
      } else {
        validate83.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate83.errors = vErrors;
    return errors === 0;
  }
  validate83.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate76(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate76.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status")) ||
          ((data.conditions === undefined || !func0.call(data, "conditions")) &&
            (missing0 = "conditions"))
        ) {
          validate76.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(
              key0 === "status" ||
              key0 === "conditions" ||
              key0 === "periods" ||
              key0 === "ignoredConditions"
            )) {
              validate76.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.status !== undefined && func0.call(data, "status")) {
              let data0 = data.status;
              const _errs2 = errors;
              if (typeof data0 !== "string") {
                validate76.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/type",
                    keyword: "type",
                    params: { type: "string" },
                    message: "must be string",
                  },
                ];
                return false;
              }
              if (!(
                data0 === "OK" ||
                data0 === "WARN" ||
                data0 === "ERROR" ||
                data0 === "NONE"
              )) {
                validate76.errors = [
                  {
                    instancePath: instancePath + "/status",
                    schemaPath: "#/properties/status/enum",
                    keyword: "enum",
                    params: { allowedValues: schema27.properties.status.enum },
                    message: "must be equal to one of the allowed values",
                  },
                ];
                return false;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (
                data.conditions !== undefined &&
                func0.call(data, "conditions")
              ) {
                let data1 = data.conditions;
                const _errs4 = errors;
                if (errors === _errs4) {
                  if (Array.isArray(data1)) {
                    var valid1 = true;
                    const len0 = data1.length;
                    for (let i0 = 0; i0 < len0; i0++) {
                      const _errs6 = errors;
                      if (
                        !validate77(data1[i0], {
                          instancePath: instancePath + "/conditions/" + i0,
                          parentData: data1,
                          parentDataProperty: i0,
                          rootData,
                          dynamicAnchors,
                        })
                      ) {
                        vErrors =
                          vErrors === null
                            ? validate77.errors
                            : vErrors.concat(validate77.errors);
                        errors = vErrors.length;
                      }
                      var valid1 = _errs6 === errors;
                      if (!valid1) {
                        break;
                      }
                    }
                  } else {
                    validate76.errors = [
                      {
                        instancePath: instancePath + "/conditions",
                        schemaPath: "#/properties/conditions/type",
                        keyword: "type",
                        params: { type: "array" },
                        message: "must be array",
                      },
                    ];
                    return false;
                  }
                }
                var valid0 = _errs4 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.periods !== undefined && func0.call(data, "periods")) {
                  let data3 = data.periods;
                  const _errs7 = errors;
                  if (errors === _errs7) {
                    if (Array.isArray(data3)) {
                      var valid2 = true;
                      const len1 = data3.length;
                      for (let i1 = 0; i1 < len1; i1++) {
                        const _errs9 = errors;
                        if (
                          !validate83(data3[i1], {
                            instancePath: instancePath + "/periods/" + i1,
                            parentData: data3,
                            parentDataProperty: i1,
                            rootData,
                            dynamicAnchors,
                          })
                        ) {
                          vErrors =
                            vErrors === null
                              ? validate83.errors
                              : vErrors.concat(validate83.errors);
                          errors = vErrors.length;
                        }
                        var valid2 = _errs9 === errors;
                        if (!valid2) {
                          break;
                        }
                      }
                    } else {
                      validate76.errors = [
                        {
                          instancePath: instancePath + "/periods",
                          schemaPath: "#/properties/periods/type",
                          keyword: "type",
                          params: { type: "array" },
                          message: "must be array",
                        },
                      ];
                      return false;
                    }
                  }
                  var valid0 = _errs7 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (
                    data.ignoredConditions !== undefined &&
                    func0.call(data, "ignoredConditions")
                  ) {
                    const _errs10 = errors;
                    if (typeof data.ignoredConditions !== "boolean") {
                      validate76.errors = [
                        {
                          instancePath: instancePath + "/ignoredConditions",
                          schemaPath: "#/properties/ignoredConditions/type",
                          keyword: "type",
                          params: { type: "boolean" },
                          message: "must be boolean",
                        },
                      ];
                      return false;
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                }
              }
            }
          }
        }
      } else {
        validate76.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate76.errors = vErrors;
    return errors === 0;
  }
  validate76.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate90(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate90.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.index === undefined || !func0.call(data, "index")) &&
            (missing0 = "index")) ||
          ((data.value === undefined || !func0.call(data, "value")) &&
            (missing0 = "value"))
        ) {
          validate90.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(
              key0 === "index" ||
              key0 === "value" ||
              key0 === "bestValue"
            )) {
              validate90.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.index !== undefined && func0.call(data, "index")) {
              const _errs2 = errors;
              if (
                !validate80(data.index, {
                  instancePath: instancePath + "/index",
                  parentData: data,
                  parentDataProperty: "index",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate80.errors
                    : vErrors.concat(validate80.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.value !== undefined && func0.call(data, "value")) {
                let data1 = data.value;
                const _errs3 = errors;
                if (errors === _errs3) {
                  if (typeof data1 === "string") {
                    if (func65(data1) > 1024) {
                      validate90.errors = [
                        {
                          instancePath: instancePath + "/value",
                          schemaPath: "#/properties/value/maxLength",
                          keyword: "maxLength",
                          params: { limit: 1024 },
                          message: "must NOT have more than 1024 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data1) < 1) {
                        validate90.errors = [
                          {
                            instancePath: instancePath + "/value",
                            schemaPath: "#/properties/value/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      }
                    }
                  } else {
                    validate90.errors = [
                      {
                        instancePath: instancePath + "/value",
                        schemaPath: "#/properties/value/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (
                  data.bestValue !== undefined &&
                  func0.call(data, "bestValue")
                ) {
                  const _errs5 = errors;
                  if (typeof data.bestValue !== "boolean") {
                    validate90.errors = [
                      {
                        instancePath: instancePath + "/bestValue",
                        schemaPath: "#/properties/bestValue/type",
                        keyword: "type",
                        params: { type: "boolean" },
                        message: "must be boolean",
                      },
                    ];
                    return false;
                  }
                  var valid0 = _errs5 === errors;
                } else {
                  var valid0 = true;
                }
              }
            }
          }
        }
      } else {
        validate90.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate90.errors = vErrors;
    return errors === 0;
  }
  validate90.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate88(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate88.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    const _errs1 = errors;
    let valid0 = false;
    const _errs2 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (
        (data.value === undefined || !func0.call(data, "value")) &&
        (missing0 = "value")
      ) {
        const err0 = {
          instancePath,
          schemaPath: "#/anyOf/0/required",
          keyword: "required",
          params: { missingProperty: missing0 },
          message: "must have required property '" + missing0 + "'",
        };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
    }
    var _valid0 = _errs2 === errors;
    valid0 = valid0 || _valid0;
    if (_valid0) {
      var props0 = {};
      props0.value = true;
    }
    const _errs3 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing1;
      if (
        (data.periods === undefined || !func0.call(data, "periods")) &&
        (missing1 = "periods")
      ) {
        const err1 = {
          instancePath,
          schemaPath: "#/anyOf/1/required",
          keyword: "required",
          params: { missingProperty: missing1 },
          message: "must have required property '" + missing1 + "'",
        };
        if (vErrors === null) {
          vErrors = [err1];
        } else {
          vErrors.push(err1);
        }
        errors++;
      }
    }
    var _valid0 = _errs3 === errors;
    valid0 = valid0 || _valid0;
    if (_valid0) {
      if (props0 !== true) {
        props0 = props0 || {};
        props0.periods = true;
      }
    }
    if (!valid0) {
      const err2 = {
        instancePath,
        schemaPath: "#/anyOf",
        keyword: "anyOf",
        params: {},
        message: "must match a schema in anyOf",
      };
      if (vErrors === null) {
        vErrors = [err2];
      } else {
        vErrors.push(err2);
      }
      errors++;
      validate88.errors = vErrors;
      return false;
    } else {
      errors = _errs1;
      if (vErrors !== null) {
        if (_errs1) {
          vErrors.length = _errs1;
        } else {
          vErrors = null;
        }
      }
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing2;
        if (
          (data.metric === undefined || !func0.call(data, "metric")) &&
          (missing2 = "metric")
        ) {
          validate88.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing2 },
              message: "must have required property '" + missing2 + "'",
            },
          ];
          return false;
        } else {
          const _errs4 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(
              key0 === "metric" ||
              key0 === "value" ||
              key0 === "unit" ||
              key0 === "bestValue" ||
              key0 === "periods"
            )) {
              validate88.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs4 === errors) {
            if (data.metric !== undefined && func0.call(data, "metric")) {
              const _errs5 = errors;
              if (
                !validate78(data.metric, {
                  instancePath: instancePath + "/metric",
                  parentData: data,
                  parentDataProperty: "metric",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate78.errors
                    : vErrors.concat(validate78.errors);
                errors = vErrors.length;
              }
              var valid1 = _errs5 === errors;
            } else {
              var valid1 = true;
            }
            if (valid1) {
              if (data.value !== undefined && func0.call(data, "value")) {
                let data1 = data.value;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data1 === "string") {
                    if (func65(data1) > 1024) {
                      validate88.errors = [
                        {
                          instancePath: instancePath + "/value",
                          schemaPath: "#/properties/value/maxLength",
                          keyword: "maxLength",
                          params: { limit: 1024 },
                          message: "must NOT have more than 1024 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data1) < 1) {
                        validate88.errors = [
                          {
                            instancePath: instancePath + "/value",
                            schemaPath: "#/properties/value/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      }
                    }
                  } else {
                    validate88.errors = [
                      {
                        instancePath: instancePath + "/value",
                        schemaPath: "#/properties/value/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid1 = _errs6 === errors;
              } else {
                var valid1 = true;
              }
              if (valid1) {
                if (data.unit !== undefined && func0.call(data, "unit")) {
                  let data2 = data.unit;
                  const _errs8 = errors;
                  if (errors === _errs8) {
                    if (typeof data2 === "string") {
                      if (func65(data2) > 64) {
                        validate88.errors = [
                          {
                            instancePath: instancePath + "/unit",
                            schemaPath: "#/properties/unit/maxLength",
                            keyword: "maxLength",
                            params: { limit: 64 },
                            message: "must NOT have more than 64 characters",
                          },
                        ];
                        return false;
                      } else {
                        if (func65(data2) < 1) {
                          validate88.errors = [
                            {
                              instancePath: instancePath + "/unit",
                              schemaPath: "#/properties/unit/minLength",
                              keyword: "minLength",
                              params: { limit: 1 },
                              message: "must NOT have fewer than 1 characters",
                            },
                          ];
                          return false;
                        }
                      }
                    } else {
                      validate88.errors = [
                        {
                          instancePath: instancePath + "/unit",
                          schemaPath: "#/properties/unit/type",
                          keyword: "type",
                          params: { type: "string" },
                          message: "must be string",
                        },
                      ];
                      return false;
                    }
                  }
                  var valid1 = _errs8 === errors;
                } else {
                  var valid1 = true;
                }
                if (valid1) {
                  if (
                    data.bestValue !== undefined &&
                    func0.call(data, "bestValue")
                  ) {
                    const _errs10 = errors;
                    if (typeof data.bestValue !== "boolean") {
                      validate88.errors = [
                        {
                          instancePath: instancePath + "/bestValue",
                          schemaPath: "#/properties/bestValue/type",
                          keyword: "type",
                          params: { type: "boolean" },
                          message: "must be boolean",
                        },
                      ];
                      return false;
                    }
                    var valid1 = _errs10 === errors;
                  } else {
                    var valid1 = true;
                  }
                  if (valid1) {
                    if (
                      data.periods !== undefined &&
                      func0.call(data, "periods")
                    ) {
                      let data4 = data.periods;
                      const _errs12 = errors;
                      if (errors === _errs12) {
                        if (Array.isArray(data4)) {
                          if (data4.length < 1) {
                            validate88.errors = [
                              {
                                instancePath: instancePath + "/periods",
                                schemaPath: "#/properties/periods/minItems",
                                keyword: "minItems",
                                params: { limit: 1 },
                                message: "must NOT have fewer than 1 items",
                              },
                            ];
                            return false;
                          } else {
                            var valid2 = true;
                            const len0 = data4.length;
                            for (let i0 = 0; i0 < len0; i0++) {
                              const _errs14 = errors;
                              if (
                                !validate90(data4[i0], {
                                  instancePath: instancePath + "/periods/" + i0,
                                  parentData: data4,
                                  parentDataProperty: i0,
                                  rootData,
                                  dynamicAnchors,
                                })
                              ) {
                                vErrors =
                                  vErrors === null
                                    ? validate90.errors
                                    : vErrors.concat(validate90.errors);
                                errors = vErrors.length;
                              }
                              var valid2 = _errs14 === errors;
                              if (!valid2) {
                                break;
                              }
                            }
                          }
                        } else {
                          validate88.errors = [
                            {
                              instancePath: instancePath + "/periods",
                              schemaPath: "#/properties/periods/type",
                              keyword: "type",
                              params: { type: "array" },
                              message: "must be array",
                            },
                          ];
                          return false;
                        }
                      }
                      var valid1 = _errs12 === errors;
                    } else {
                      var valid1 = true;
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        validate88.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate88.errors = vErrors;
    return errors === 0;
  }
  validate88.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  const schema34 = {
    properties: {
      key: { $ref: "#/$defs/key" },
      component: { type: "string", minLength: 1, maxLength: 4096 },
      message: { type: "string", minLength: 1, maxLength: 16384 },
      status: { $ref: "#/$defs/label" },
      resolution: { $ref: "#/$defs/label" },
      filePath: { $ref: "#/$defs/filePath" },
      line: { $ref: "#/$defs/positiveInteger" },
      url: { $ref: "#/$defs/link" },
      rule: { type: "string", minLength: 1, maxLength: 256 },
      type: { $ref: "#/$defs/label" },
      severity: { $ref: "#/$defs/label" },
      impacts: { type: "array", items: { $ref: "#/$defs/impact" } },
    },
  };
  const pattern10 = new RegExp("^[A-Za-z0-9_:-]+$", "u");

  function validate95(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate95.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 256) {
          validate95.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 256 },
              message: "must NOT have more than 256 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate95.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern10.test(data)) {
              validate95.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[A-Za-z0-9_:-]+$" },
                  message: 'must match pattern "' + "^[A-Za-z0-9_:-]+$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate95.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate95.errors = vErrors;
    return errors === 0;
  }
  validate95.evaluated = { dynamicProps: false, dynamicItems: false };
  const pattern11 = new RegExp("^[A-Z_]+$", "u");

  function validate97(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate97.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 64) {
          validate97.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 64 },
              message: "must NOT have more than 64 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate97.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern11.test(data)) {
              validate97.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: { pattern: "^[A-Z_]+$" },
                  message: 'must match pattern "' + "^[A-Z_]+$" + '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate97.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate97.errors = vErrors;
    return errors === 0;
  }
  validate97.evaluated = { dynamicProps: false, dynamicItems: false };
  const pattern12 = new RegExp(
    "^(?!/|[A-Za-z]:|(?:[^/]+/)*\\.{1,2}(?:/|$))[^/\\\\\\u0000-\\u001f\\u007f]+(?:/[^/\\\\\\u0000-\\u001f\\u007f]+)*$",
    "u",
  );

  function validate100(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate100.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 4096) {
          validate100.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 4096 },
              message: "must NOT have more than 4096 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate100.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern12.test(data)) {
              validate100.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: {
                    pattern:
                      "^(?!/|[A-Za-z]:|(?:[^/]+/)*\\.{1,2}(?:/|$))[^/\\\\\\u0000-\\u001f\\u007f]+(?:/[^/\\\\\\u0000-\\u001f\\u007f]+)*$",
                  },
                  message:
                    'must match pattern "' +
                    "^(?!/|[A-Za-z]:|(?:[^/]+/)*\\.{1,2}(?:/|$))[^/\\\\\\u0000-\\u001f\\u007f]+(?:/[^/\\\\\\u0000-\\u001f\\u007f]+)*$" +
                    '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate100.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate100.errors = vErrors;
    return errors === 0;
  }
  validate100.evaluated = { dynamicProps: false, dynamicItems: false };
  const pattern13 = new RegExp(
    "^https://sonarcloud\\.io/project/(issues|security_hotspots)\\?[^\\s\\\\#]+$",
    "u",
  );

  function validate103(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate103.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    {
      if (typeof data === "string") {
        if (func65(data) > 4096) {
          validate103.errors = [
            {
              instancePath,
              schemaPath: "#/maxLength",
              keyword: "maxLength",
              params: { limit: 4096 },
              message: "must NOT have more than 4096 characters",
            },
          ];
          return false;
        } else {
          if (func65(data) < 1) {
            validate103.errors = [
              {
                instancePath,
                schemaPath: "#/minLength",
                keyword: "minLength",
                params: { limit: 1 },
                message: "must NOT have fewer than 1 characters",
              },
            ];
            return false;
          } else {
            if (!pattern13.test(data)) {
              validate103.errors = [
                {
                  instancePath,
                  schemaPath: "#/pattern",
                  keyword: "pattern",
                  params: {
                    pattern:
                      "^https://sonarcloud\\.io/project/(issues|security_hotspots)\\?[^\\s\\\\#]+$",
                  },
                  message:
                    'must match pattern "' +
                    "^https://sonarcloud\\.io/project/(issues|security_hotspots)\\?[^\\s\\\\#]+$" +
                    '"',
                },
              ];
              return false;
            }
          }
        }
      } else {
        validate103.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "string" },
            message: "must be string",
          },
        ];
        return false;
      }
    }
    validate103.errors = vErrors;
    return errors === 0;
  }
  validate103.evaluated = { dynamicProps: false, dynamicItems: false };

  function validate107(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate107.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.softwareQuality === undefined ||
            !func0.call(data, "softwareQuality")) &&
            (missing0 = "softwareQuality")) ||
          ((data.severity === undefined || !func0.call(data, "severity")) &&
            (missing0 = "severity"))
        ) {
          validate107.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!(key0 === "softwareQuality" || key0 === "severity")) {
              validate107.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (
              data.softwareQuality !== undefined &&
              func0.call(data, "softwareQuality")
            ) {
              const _errs2 = errors;
              if (
                !validate97(data.softwareQuality, {
                  instancePath: instancePath + "/softwareQuality",
                  parentData: data,
                  parentDataProperty: "softwareQuality",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate97.errors
                    : vErrors.concat(validate97.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.severity !== undefined && func0.call(data, "severity")) {
                const _errs3 = errors;
                if (
                  !validate97(data.severity, {
                    instancePath: instancePath + "/severity",
                    parentData: data,
                    parentDataProperty: "severity",
                    rootData,
                    dynamicAnchors,
                  })
                ) {
                  vErrors =
                    vErrors === null
                      ? validate97.errors
                      : vErrors.concat(validate97.errors);
                  errors = vErrors.length;
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
            }
          }
        }
      } else {
        validate107.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate107.errors = vErrors;
    return errors === 0;
  }
  validate107.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  function validate94(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate94.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.key === undefined || !func0.call(data, "key")) &&
            (missing0 = "key")) ||
          ((data.component === undefined || !func0.call(data, "component")) &&
            (missing0 = "component")) ||
          ((data.message === undefined || !func0.call(data, "message")) &&
            (missing0 = "message")) ||
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status"))
        ) {
          validate94.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!func0.call(schema34.properties, key0)) {
              validate94.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.key !== undefined && func0.call(data, "key")) {
              const _errs2 = errors;
              if (
                !validate95(data.key, {
                  instancePath: instancePath + "/key",
                  parentData: data,
                  parentDataProperty: "key",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate95.errors
                    : vErrors.concat(validate95.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (
                data.component !== undefined &&
                func0.call(data, "component")
              ) {
                let data1 = data.component;
                const _errs3 = errors;
                if (errors === _errs3) {
                  if (typeof data1 === "string") {
                    if (func65(data1) > 4096) {
                      validate94.errors = [
                        {
                          instancePath: instancePath + "/component",
                          schemaPath: "#/properties/component/maxLength",
                          keyword: "maxLength",
                          params: { limit: 4096 },
                          message: "must NOT have more than 4096 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data1) < 1) {
                        validate94.errors = [
                          {
                            instancePath: instancePath + "/component",
                            schemaPath: "#/properties/component/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      }
                    }
                  } else {
                    validate94.errors = [
                      {
                        instancePath: instancePath + "/component",
                        schemaPath: "#/properties/component/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.message !== undefined && func0.call(data, "message")) {
                  let data2 = data.message;
                  const _errs5 = errors;
                  if (errors === _errs5) {
                    if (typeof data2 === "string") {
                      if (func65(data2) > 16384) {
                        validate94.errors = [
                          {
                            instancePath: instancePath + "/message",
                            schemaPath: "#/properties/message/maxLength",
                            keyword: "maxLength",
                            params: { limit: 16384 },
                            message: "must NOT have more than 16384 characters",
                          },
                        ];
                        return false;
                      } else {
                        if (func65(data2) < 1) {
                          validate94.errors = [
                            {
                              instancePath: instancePath + "/message",
                              schemaPath: "#/properties/message/minLength",
                              keyword: "minLength",
                              params: { limit: 1 },
                              message: "must NOT have fewer than 1 characters",
                            },
                          ];
                          return false;
                        }
                      }
                    } else {
                      validate94.errors = [
                        {
                          instancePath: instancePath + "/message",
                          schemaPath: "#/properties/message/type",
                          keyword: "type",
                          params: { type: "string" },
                          message: "must be string",
                        },
                      ];
                      return false;
                    }
                  }
                  var valid0 = _errs5 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.status !== undefined && func0.call(data, "status")) {
                    const _errs7 = errors;
                    if (
                      !validate97(data.status, {
                        instancePath: instancePath + "/status",
                        parentData: data,
                        parentDataProperty: "status",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate97.errors
                          : vErrors.concat(validate97.errors);
                      errors = vErrors.length;
                    }
                    var valid0 = _errs7 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (
                      data.resolution !== undefined &&
                      func0.call(data, "resolution")
                    ) {
                      const _errs8 = errors;
                      if (
                        !validate97(data.resolution, {
                          instancePath: instancePath + "/resolution",
                          parentData: data,
                          parentDataProperty: "resolution",
                          rootData,
                          dynamicAnchors,
                        })
                      ) {
                        vErrors =
                          vErrors === null
                            ? validate97.errors
                            : vErrors.concat(validate97.errors);
                        errors = vErrors.length;
                      }
                      var valid0 = _errs8 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (
                        data.filePath !== undefined &&
                        func0.call(data, "filePath")
                      ) {
                        const _errs9 = errors;
                        if (
                          !validate100(data.filePath, {
                            instancePath: instancePath + "/filePath",
                            parentData: data,
                            parentDataProperty: "filePath",
                            rootData,
                            dynamicAnchors,
                          })
                        ) {
                          vErrors =
                            vErrors === null
                              ? validate100.errors
                              : vErrors.concat(validate100.errors);
                          errors = vErrors.length;
                        }
                        var valid0 = _errs9 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (
                          data.line !== undefined &&
                          func0.call(data, "line")
                        ) {
                          const _errs10 = errors;
                          if (
                            !validate80(data.line, {
                              instancePath: instancePath + "/line",
                              parentData: data,
                              parentDataProperty: "line",
                              rootData,
                              dynamicAnchors,
                            })
                          ) {
                            vErrors =
                              vErrors === null
                                ? validate80.errors
                                : vErrors.concat(validate80.errors);
                            errors = vErrors.length;
                          }
                          var valid0 = _errs10 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (
                            data.url !== undefined &&
                            func0.call(data, "url")
                          ) {
                            const _errs11 = errors;
                            if (
                              !validate103(data.url, {
                                instancePath: instancePath + "/url",
                                parentData: data,
                                parentDataProperty: "url",
                                rootData,
                                dynamicAnchors,
                              })
                            ) {
                              vErrors =
                                vErrors === null
                                  ? validate103.errors
                                  : vErrors.concat(validate103.errors);
                              errors = vErrors.length;
                            }
                            var valid0 = _errs11 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (
                              data.rule !== undefined &&
                              func0.call(data, "rule")
                            ) {
                              let data8 = data.rule;
                              const _errs12 = errors;
                              if (errors === _errs12) {
                                if (typeof data8 === "string") {
                                  if (func65(data8) > 256) {
                                    validate94.errors = [
                                      {
                                        instancePath: instancePath + "/rule",
                                        schemaPath:
                                          "#/properties/rule/maxLength",
                                        keyword: "maxLength",
                                        params: { limit: 256 },
                                        message:
                                          "must NOT have more than 256 characters",
                                      },
                                    ];
                                    return false;
                                  } else {
                                    if (func65(data8) < 1) {
                                      validate94.errors = [
                                        {
                                          instancePath: instancePath + "/rule",
                                          schemaPath:
                                            "#/properties/rule/minLength",
                                          keyword: "minLength",
                                          params: { limit: 1 },
                                          message:
                                            "must NOT have fewer than 1 characters",
                                        },
                                      ];
                                      return false;
                                    }
                                  }
                                } else {
                                  validate94.errors = [
                                    {
                                      instancePath: instancePath + "/rule",
                                      schemaPath: "#/properties/rule/type",
                                      keyword: "type",
                                      params: { type: "string" },
                                      message: "must be string",
                                    },
                                  ];
                                  return false;
                                }
                              }
                              var valid0 = _errs12 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (
                                data.type !== undefined &&
                                func0.call(data, "type")
                              ) {
                                const _errs14 = errors;
                                if (
                                  !validate97(data.type, {
                                    instancePath: instancePath + "/type",
                                    parentData: data,
                                    parentDataProperty: "type",
                                    rootData,
                                    dynamicAnchors,
                                  })
                                ) {
                                  vErrors =
                                    vErrors === null
                                      ? validate97.errors
                                      : vErrors.concat(validate97.errors);
                                  errors = vErrors.length;
                                }
                                var valid0 = _errs14 === errors;
                              } else {
                                var valid0 = true;
                              }
                              if (valid0) {
                                if (
                                  data.severity !== undefined &&
                                  func0.call(data, "severity")
                                ) {
                                  const _errs15 = errors;
                                  if (
                                    !validate97(data.severity, {
                                      instancePath: instancePath + "/severity",
                                      parentData: data,
                                      parentDataProperty: "severity",
                                      rootData,
                                      dynamicAnchors,
                                    })
                                  ) {
                                    vErrors =
                                      vErrors === null
                                        ? validate97.errors
                                        : vErrors.concat(validate97.errors);
                                    errors = vErrors.length;
                                  }
                                  var valid0 = _errs15 === errors;
                                } else {
                                  var valid0 = true;
                                }
                                if (valid0) {
                                  if (
                                    data.impacts !== undefined &&
                                    func0.call(data, "impacts")
                                  ) {
                                    let data11 = data.impacts;
                                    const _errs16 = errors;
                                    if (errors === _errs16) {
                                      if (Array.isArray(data11)) {
                                        var valid1 = true;
                                        const len0 = data11.length;
                                        for (let i0 = 0; i0 < len0; i0++) {
                                          const _errs18 = errors;
                                          if (
                                            !validate107(data11[i0], {
                                              instancePath:
                                                instancePath + "/impacts/" + i0,
                                              parentData: data11,
                                              parentDataProperty: i0,
                                              rootData,
                                              dynamicAnchors,
                                            })
                                          ) {
                                            vErrors =
                                              vErrors === null
                                                ? validate107.errors
                                                : vErrors.concat(
                                                    validate107.errors,
                                                  );
                                            errors = vErrors.length;
                                          }
                                          var valid1 = _errs18 === errors;
                                          if (!valid1) {
                                            break;
                                          }
                                        }
                                      } else {
                                        validate94.errors = [
                                          {
                                            instancePath:
                                              instancePath + "/impacts",
                                            schemaPath:
                                              "#/properties/impacts/type",
                                            keyword: "type",
                                            params: { type: "array" },
                                            message: "must be array",
                                          },
                                        ];
                                        return false;
                                      }
                                    }
                                    var valid0 = _errs16 === errors;
                                  } else {
                                    var valid0 = true;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        validate94.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate94.errors = vErrors;
    return errors === 0;
  }
  validate94.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  const schema40 = {
    properties: {
      key: { $ref: "#/$defs/key" },
      component: { type: "string", minLength: 1, maxLength: 4096 },
      message: { type: "string", minLength: 1, maxLength: 16384 },
      status: { $ref: "#/$defs/label" },
      resolution: { $ref: "#/$defs/label" },
      filePath: { $ref: "#/$defs/filePath" },
      line: { $ref: "#/$defs/positiveInteger" },
      url: { $ref: "#/$defs/link" },
      ruleKey: { type: "string", minLength: 1, maxLength: 256 },
      securityCategory: { type: "string", minLength: 1, maxLength: 256 },
      vulnerabilityProbability: { $ref: "#/$defs/label" },
    },
  };

  function validate112(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate112.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (
          ((data.key === undefined || !func0.call(data, "key")) &&
            (missing0 = "key")) ||
          ((data.component === undefined || !func0.call(data, "component")) &&
            (missing0 = "component")) ||
          ((data.message === undefined || !func0.call(data, "message")) &&
            (missing0 = "message")) ||
          ((data.status === undefined || !func0.call(data, "status")) &&
            (missing0 = "status"))
        ) {
          validate112.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing0 },
              message: "must have required property '" + missing0 + "'",
            },
          ];
          return false;
        } else {
          const _errs1 = errors;
          for (const key0 of Object.keys(data)) {
            if (!func0.call(schema40.properties, key0)) {
              validate112.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs1 === errors) {
            if (data.key !== undefined && func0.call(data, "key")) {
              const _errs2 = errors;
              if (
                !validate95(data.key, {
                  instancePath: instancePath + "/key",
                  parentData: data,
                  parentDataProperty: "key",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate95.errors
                    : vErrors.concat(validate95.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (
                data.component !== undefined &&
                func0.call(data, "component")
              ) {
                let data1 = data.component;
                const _errs3 = errors;
                if (errors === _errs3) {
                  if (typeof data1 === "string") {
                    if (func65(data1) > 4096) {
                      validate112.errors = [
                        {
                          instancePath: instancePath + "/component",
                          schemaPath: "#/properties/component/maxLength",
                          keyword: "maxLength",
                          params: { limit: 4096 },
                          message: "must NOT have more than 4096 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data1) < 1) {
                        validate112.errors = [
                          {
                            instancePath: instancePath + "/component",
                            schemaPath: "#/properties/component/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      }
                    }
                  } else {
                    validate112.errors = [
                      {
                        instancePath: instancePath + "/component",
                        schemaPath: "#/properties/component/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid0 = _errs3 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.message !== undefined && func0.call(data, "message")) {
                  let data2 = data.message;
                  const _errs5 = errors;
                  if (errors === _errs5) {
                    if (typeof data2 === "string") {
                      if (func65(data2) > 16384) {
                        validate112.errors = [
                          {
                            instancePath: instancePath + "/message",
                            schemaPath: "#/properties/message/maxLength",
                            keyword: "maxLength",
                            params: { limit: 16384 },
                            message: "must NOT have more than 16384 characters",
                          },
                        ];
                        return false;
                      } else {
                        if (func65(data2) < 1) {
                          validate112.errors = [
                            {
                              instancePath: instancePath + "/message",
                              schemaPath: "#/properties/message/minLength",
                              keyword: "minLength",
                              params: { limit: 1 },
                              message: "must NOT have fewer than 1 characters",
                            },
                          ];
                          return false;
                        }
                      }
                    } else {
                      validate112.errors = [
                        {
                          instancePath: instancePath + "/message",
                          schemaPath: "#/properties/message/type",
                          keyword: "type",
                          params: { type: "string" },
                          message: "must be string",
                        },
                      ];
                      return false;
                    }
                  }
                  var valid0 = _errs5 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.status !== undefined && func0.call(data, "status")) {
                    const _errs7 = errors;
                    if (
                      !validate97(data.status, {
                        instancePath: instancePath + "/status",
                        parentData: data,
                        parentDataProperty: "status",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate97.errors
                          : vErrors.concat(validate97.errors);
                      errors = vErrors.length;
                    }
                    var valid0 = _errs7 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (
                      data.resolution !== undefined &&
                      func0.call(data, "resolution")
                    ) {
                      const _errs8 = errors;
                      if (
                        !validate97(data.resolution, {
                          instancePath: instancePath + "/resolution",
                          parentData: data,
                          parentDataProperty: "resolution",
                          rootData,
                          dynamicAnchors,
                        })
                      ) {
                        vErrors =
                          vErrors === null
                            ? validate97.errors
                            : vErrors.concat(validate97.errors);
                        errors = vErrors.length;
                      }
                      var valid0 = _errs8 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (
                        data.filePath !== undefined &&
                        func0.call(data, "filePath")
                      ) {
                        const _errs9 = errors;
                        if (
                          !validate100(data.filePath, {
                            instancePath: instancePath + "/filePath",
                            parentData: data,
                            parentDataProperty: "filePath",
                            rootData,
                            dynamicAnchors,
                          })
                        ) {
                          vErrors =
                            vErrors === null
                              ? validate100.errors
                              : vErrors.concat(validate100.errors);
                          errors = vErrors.length;
                        }
                        var valid0 = _errs9 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (
                          data.line !== undefined &&
                          func0.call(data, "line")
                        ) {
                          const _errs10 = errors;
                          if (
                            !validate80(data.line, {
                              instancePath: instancePath + "/line",
                              parentData: data,
                              parentDataProperty: "line",
                              rootData,
                              dynamicAnchors,
                            })
                          ) {
                            vErrors =
                              vErrors === null
                                ? validate80.errors
                                : vErrors.concat(validate80.errors);
                            errors = vErrors.length;
                          }
                          var valid0 = _errs10 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (
                            data.url !== undefined &&
                            func0.call(data, "url")
                          ) {
                            const _errs11 = errors;
                            if (
                              !validate103(data.url, {
                                instancePath: instancePath + "/url",
                                parentData: data,
                                parentDataProperty: "url",
                                rootData,
                                dynamicAnchors,
                              })
                            ) {
                              vErrors =
                                vErrors === null
                                  ? validate103.errors
                                  : vErrors.concat(validate103.errors);
                              errors = vErrors.length;
                            }
                            var valid0 = _errs11 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (
                              data.ruleKey !== undefined &&
                              func0.call(data, "ruleKey")
                            ) {
                              let data8 = data.ruleKey;
                              const _errs12 = errors;
                              if (errors === _errs12) {
                                if (typeof data8 === "string") {
                                  if (func65(data8) > 256) {
                                    validate112.errors = [
                                      {
                                        instancePath: instancePath + "/ruleKey",
                                        schemaPath:
                                          "#/properties/ruleKey/maxLength",
                                        keyword: "maxLength",
                                        params: { limit: 256 },
                                        message:
                                          "must NOT have more than 256 characters",
                                      },
                                    ];
                                    return false;
                                  } else {
                                    if (func65(data8) < 1) {
                                      validate112.errors = [
                                        {
                                          instancePath:
                                            instancePath + "/ruleKey",
                                          schemaPath:
                                            "#/properties/ruleKey/minLength",
                                          keyword: "minLength",
                                          params: { limit: 1 },
                                          message:
                                            "must NOT have fewer than 1 characters",
                                        },
                                      ];
                                      return false;
                                    }
                                  }
                                } else {
                                  validate112.errors = [
                                    {
                                      instancePath: instancePath + "/ruleKey",
                                      schemaPath: "#/properties/ruleKey/type",
                                      keyword: "type",
                                      params: { type: "string" },
                                      message: "must be string",
                                    },
                                  ];
                                  return false;
                                }
                              }
                              var valid0 = _errs12 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (
                                data.securityCategory !== undefined &&
                                func0.call(data, "securityCategory")
                              ) {
                                let data9 = data.securityCategory;
                                const _errs14 = errors;
                                if (errors === _errs14) {
                                  if (typeof data9 === "string") {
                                    if (func65(data9) > 256) {
                                      validate112.errors = [
                                        {
                                          instancePath:
                                            instancePath + "/securityCategory",
                                          schemaPath:
                                            "#/properties/securityCategory/maxLength",
                                          keyword: "maxLength",
                                          params: { limit: 256 },
                                          message:
                                            "must NOT have more than 256 characters",
                                        },
                                      ];
                                      return false;
                                    } else {
                                      if (func65(data9) < 1) {
                                        validate112.errors = [
                                          {
                                            instancePath:
                                              instancePath +
                                              "/securityCategory",
                                            schemaPath:
                                              "#/properties/securityCategory/minLength",
                                            keyword: "minLength",
                                            params: { limit: 1 },
                                            message:
                                              "must NOT have fewer than 1 characters",
                                          },
                                        ];
                                        return false;
                                      }
                                    }
                                  } else {
                                    validate112.errors = [
                                      {
                                        instancePath:
                                          instancePath + "/securityCategory",
                                        schemaPath:
                                          "#/properties/securityCategory/type",
                                        keyword: "type",
                                        params: { type: "string" },
                                        message: "must be string",
                                      },
                                    ];
                                    return false;
                                  }
                                }
                                var valid0 = _errs14 === errors;
                              } else {
                                var valid0 = true;
                              }
                              if (valid0) {
                                if (
                                  data.vulnerabilityProbability !== undefined &&
                                  func0.call(data, "vulnerabilityProbability")
                                ) {
                                  const _errs16 = errors;
                                  if (
                                    !validate97(data.vulnerabilityProbability, {
                                      instancePath:
                                        instancePath +
                                        "/vulnerabilityProbability",
                                      parentData: data,
                                      parentDataProperty:
                                        "vulnerabilityProbability",
                                      rootData,
                                      dynamicAnchors,
                                    })
                                  ) {
                                    vErrors =
                                      vErrors === null
                                        ? validate97.errors
                                        : vErrors.concat(validate97.errors);
                                    errors = vErrors.length;
                                  }
                                  var valid0 = _errs16 === errors;
                                } else {
                                  var valid0 = true;
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        validate112.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate112.errors = vErrors;
    return errors === 0;
  }
  validate112.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };

  const pattern6 = new RegExp("^[A-Za-z0-9_.:-]+$", "u");
  const pattern7 = new RegExp(
    "^https://sonarcloud\\.io/project/overview\\?id=[A-Za-z0-9_.:%-]+$",
    "u",
  );

  function validate52(
    data,
    {
      instancePath = "",
      parentData,
      parentDataProperty,
      rootData = data,
      dynamicAnchors = {},
    } = {},
  ) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate52.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = undefined;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = undefined;
    }
    const _errs1 = errors;
    let valid0 = false;
    let passing0 = null;
    const _errs2 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (
        (data.branch === undefined || !func0.call(data, "branch")) &&
        (missing0 = "branch")
      ) {
        const err0 = {
          instancePath,
          schemaPath: "#/oneOf/0/required",
          keyword: "required",
          params: { missingProperty: missing0 },
          message: "must have required property '" + missing0 + "'",
        };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      } else {
        if (data.shaSource !== undefined && func0.call(data, "shaSource")) {
          const _errs3 = errors;
          if ("github.sha" !== data.shaSource) {
            const err1 = {
              instancePath: instancePath + "/shaSource",
              schemaPath: "#/oneOf/0/properties/shaSource/const",
              keyword: "const",
              params: { allowedValue: "github.sha" },
              message: "must be equal to constant",
            };
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
          }
          var valid1 = _errs3 === errors;
        } else {
          var valid1 = true;
        }
        if (valid1) {
          if (
            data.verificationMethod !== undefined &&
            func0.call(data, "verificationMethod")
          ) {
            const _errs4 = errors;
            if ("analysis-id" !== data.verificationMethod) {
              const err2 = {
                instancePath: instancePath + "/verificationMethod",
                schemaPath: "#/oneOf/0/properties/verificationMethod/const",
                keyword: "const",
                params: { allowedValue: "analysis-id" },
                message: "must be equal to constant",
              };
              if (vErrors === null) {
                vErrors = [err2];
              } else {
                vErrors.push(err2);
              }
              errors++;
            }
            var valid1 = _errs4 === errors;
          } else {
            var valid1 = true;
          }
          if (valid1) {
            if (
              data.pullRequest !== undefined &&
              func0.call(data, "pullRequest")
            ) {
              var valid1 = false;
              const err3 = {
                instancePath: instancePath + "/pullRequest",
                schemaPath: "#/oneOf/0/properties/pullRequest/false schema",
                keyword: "false schema",
                params: {},
                message: "boolean schema is false",
              };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            } else {
              var valid1 = true;
            }
            if (valid1) {
              if (data.branch !== undefined && func0.call(data, "branch")) {
                const _errs5 = errors;
                if (
                  !validate53(data.branch, {
                    instancePath: instancePath + "/branch",
                    parentData: data,
                    parentDataProperty: "branch",
                    rootData,
                    dynamicAnchors,
                  })
                ) {
                  vErrors =
                    vErrors === null
                      ? validate53.errors
                      : vErrors.concat(validate53.errors);
                  errors = vErrors.length;
                }
                var valid1 = _errs5 === errors;
              } else {
                var valid1 = true;
              }
            }
          }
        }
      }
    }
    var _valid0 = _errs2 === errors;
    if (_valid0) {
      valid0 = true;
      passing0 = 0;
      var props0 = {};
      props0.shaSource = true;
      props0.verificationMethod = true;
      props0.pullRequest = true;
      props0.branch = true;
    }
    const _errs6 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing1;
      if (
        ((data.pullRequest === undefined || !func0.call(data, "pullRequest")) &&
          (missing1 = "pullRequest")) ||
        ((data.observedRevision === undefined ||
          !func0.call(data, "observedRevision")) &&
          (missing1 = "observedRevision"))
      ) {
        const err4 = {
          instancePath,
          schemaPath: "#/oneOf/1/required",
          keyword: "required",
          params: { missingProperty: missing1 },
          message: "must have required property '" + missing1 + "'",
        };
        if (vErrors === null) {
          vErrors = [err4];
        } else {
          vErrors.push(err4);
        }
        errors++;
      } else {
        if (data.shaSource !== undefined && func0.call(data, "shaSource")) {
          const _errs7 = errors;
          if ("github.event.pull_request.head.sha" !== data.shaSource) {
            const err5 = {
              instancePath: instancePath + "/shaSource",
              schemaPath: "#/oneOf/1/properties/shaSource/const",
              keyword: "const",
              params: { allowedValue: "github.event.pull_request.head.sha" },
              message: "must be equal to constant",
            };
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
          var valid2 = _errs7 === errors;
        } else {
          var valid2 = true;
        }
        if (valid2) {
          if (data.hotspots !== undefined && func0.call(data, "hotspots")) {
            const _errs8 = errors;
            if (data.hotspots !== null) {
              const err6 = {
                instancePath: instancePath + "/hotspots",
                schemaPath: "#/oneOf/1/properties/hotspots/type",
                keyword: "type",
                params: { type: "null" },
                message: "must be null",
              };
              if (vErrors === null) {
                vErrors = [err6];
              } else {
                vErrors.push(err6);
              }
              errors++;
            }
            var valid2 = _errs8 === errors;
          } else {
            var valid2 = true;
          }
          if (valid2) {
            if (data.branch !== undefined && func0.call(data, "branch")) {
              var valid2 = false;
              const err7 = {
                instancePath: instancePath + "/branch",
                schemaPath: "#/oneOf/1/properties/branch/false schema",
                keyword: "false schema",
                params: {},
                message: "boolean schema is false",
              };
              if (vErrors === null) {
                vErrors = [err7];
              } else {
                vErrors.push(err7);
              }
              errors++;
            } else {
              var valid2 = true;
            }
            if (valid2) {
              if (
                data.pullRequest !== undefined &&
                func0.call(data, "pullRequest")
              ) {
                const _errs10 = errors;
                if (
                  !validate55(data.pullRequest, {
                    instancePath: instancePath + "/pullRequest",
                    parentData: data,
                    parentDataProperty: "pullRequest",
                    rootData,
                    dynamicAnchors,
                  })
                ) {
                  vErrors =
                    vErrors === null
                      ? validate55.errors
                      : vErrors.concat(validate55.errors);
                  errors = vErrors.length;
                }
                var valid2 = _errs10 === errors;
              } else {
                var valid2 = true;
              }
              if (valid2) {
                if (
                  data.observedRevision !== undefined &&
                  func0.call(data, "observedRevision")
                ) {
                  const _errs11 = errors;
                  if (
                    !validate57(data.observedRevision, {
                      instancePath: instancePath + "/observedRevision",
                      parentData: data,
                      parentDataProperty: "observedRevision",
                      rootData,
                      dynamicAnchors,
                    })
                  ) {
                    vErrors =
                      vErrors === null
                        ? validate57.errors
                        : vErrors.concat(validate57.errors);
                    errors = vErrors.length;
                  }
                  var valid2 = _errs11 === errors;
                } else {
                  var valid2 = true;
                }
              }
            }
          }
        }
      }
    }
    var _valid0 = _errs6 === errors;
    if (_valid0 && valid0) {
      valid0 = false;
      passing0 = [passing0, 1];
    } else {
      if (_valid0) {
        valid0 = true;
        passing0 = 1;
        if (props0 !== true) {
          props0 = props0 || {};
          props0.shaSource = true;
          props0.hotspots = true;
          props0.branch = true;
          props0.pullRequest = true;
          props0.observedRevision = true;
        }
      }
    }
    if (!valid0) {
      const err8 = {
        instancePath,
        schemaPath: "#/oneOf",
        keyword: "oneOf",
        params: { passingSchemas: passing0 },
        message: "must match exactly one schema in oneOf",
      };
      if (vErrors === null) {
        vErrors = [err8];
      } else {
        vErrors.push(err8);
      }
      errors++;
      validate52.errors = vErrors;
      return false;
    } else {
      errors = _errs1;
      if (vErrors !== null) {
        if (_errs1) {
          vErrors.length = _errs1;
        } else {
          vErrors = null;
        }
      }
      const _errs12 = errors;
      const _errs13 = errors;
      let valid4 = true;
      const _errs14 = errors;
      if (data && typeof data == "object" && !Array.isArray(data)) {
        if (
          data.verificationMethod !== undefined &&
          func0.call(data, "verificationMethod")
        ) {
          if ("pr-head-and-date" !== data.verificationMethod) {
            const err9 = {};
            if (vErrors === null) {
              vErrors = [err9];
            } else {
              vErrors.push(err9);
            }
            errors++;
          }
        }
      }
      var _valid1 = _errs14 === errors;
      errors = _errs13;
      if (vErrors !== null) {
        if (_errs13) {
          vErrors.length = _errs13;
        } else {
          vErrors = null;
        }
      }
      if (_valid1) {
        const _errs16 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing2;
          if (
            (data.analysisDate === undefined ||
              !func0.call(data, "analysisDate")) &&
            (missing2 = "analysisDate")
          ) {
            validate52.errors = [
              {
                instancePath,
                schemaPath: "#/allOf/0/then/required",
                keyword: "required",
                params: { missingProperty: missing2 },
                message: "must have required property '" + missing2 + "'",
              },
            ];
            return false;
          } else {
            if (
              data.analysisDate !== undefined &&
              func0.call(data, "analysisDate")
            ) {
              if (
                !validate59(data.analysisDate, {
                  instancePath: instancePath + "/analysisDate",
                  parentData: data,
                  parentDataProperty: "analysisDate",
                  rootData,
                  dynamicAnchors,
                })
              ) {
                vErrors =
                  vErrors === null
                    ? validate59.errors
                    : vErrors.concat(validate59.errors);
                errors = vErrors.length;
              }
            }
          }
        }
        var _valid1 = _errs16 === errors;
        valid4 = _valid1;
        if (valid4) {
          var props1 = {};
          props1.analysisDate = true;
          props1.verificationMethod = true;
        }
      }
      if (!valid4) {
        const err10 = {
          instancePath,
          schemaPath: "#/allOf/0/if",
          keyword: "if",
          params: { failingKeyword: "then" },
          message: 'must match "then" schema',
        };
        if (vErrors === null) {
          vErrors = [err10];
        } else {
          vErrors.push(err10);
        }
        errors++;
        validate52.errors = vErrors;
        return false;
      }
      var valid3 = _errs12 === errors;
      if (valid3) {
        if (props0 !== true && props1 !== undefined) {
          if (props1 === true) {
            props0 = true;
          } else {
            props0 = props0 || {};
            Object.assign(props0, props1);
          }
        }
        const _errs18 = errors;
        const _errs19 = errors;
        let valid7 = true;
        const _errs20 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          if (data.hotspots !== undefined && func0.call(data, "hotspots")) {
            if (data.hotspots !== null) {
              const err11 = {};
              if (vErrors === null) {
                vErrors = [err11];
              } else {
                vErrors.push(err11);
              }
              errors++;
            }
          }
        }
        var _valid2 = _errs20 === errors;
        errors = _errs19;
        if (vErrors !== null) {
          if (_errs19) {
            vErrors.length = _errs19;
          } else {
            vErrors = null;
          }
        }
        let ifClause0;
        if (_valid2) {
          const _errs23 = errors;
          if (data && typeof data == "object" && !Array.isArray(data)) {
            if (data.sections !== undefined && func0.call(data, "sections")) {
              let data12 = data.sections;
              const _errs24 = errors;
              if (errors === _errs24) {
                if (
                  data12 &&
                  typeof data12 == "object" &&
                  !Array.isArray(data12)
                ) {
                  if (
                    data12.hotspots !== undefined &&
                    func0.call(data12, "hotspots")
                  ) {
                    if (
                      !validate61(data12.hotspots, {
                        instancePath: instancePath + "/sections/hotspots",
                        parentData: data12,
                        parentDataProperty: "hotspots",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate61.errors
                          : vErrors.concat(validate61.errors);
                      errors = vErrors.length;
                    }
                  }
                } else {
                  validate52.errors = [
                    {
                      instancePath: instancePath + "/sections",
                      schemaPath: "#/allOf/1/then/properties/sections/type",
                      keyword: "type",
                      params: { type: "object" },
                      message: "must be object",
                    },
                  ];
                  return false;
                }
              }
            }
          }
          var _valid2 = _errs23 === errors;
          valid7 = _valid2;
          if (valid7) {
            var props2 = {};
            props2.sections = true;
            props2.hotspots = true;
          }
          ifClause0 = "then";
        } else {
          const _errs27 = errors;
          if (data && typeof data == "object" && !Array.isArray(data)) {
            if (data.sections !== undefined && func0.call(data, "sections")) {
              let data14 = data.sections;
              const _errs28 = errors;
              if (errors === _errs28) {
                if (
                  data14 &&
                  typeof data14 == "object" &&
                  !Array.isArray(data14)
                ) {
                  if (
                    data14.hotspots !== undefined &&
                    func0.call(data14, "hotspots")
                  ) {
                    if (
                      !validate63(data14.hotspots, {
                        instancePath: instancePath + "/sections/hotspots",
                        parentData: data14,
                        parentDataProperty: "hotspots",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate63.errors
                          : vErrors.concat(validate63.errors);
                      errors = vErrors.length;
                    }
                  }
                } else {
                  validate52.errors = [
                    {
                      instancePath: instancePath + "/sections",
                      schemaPath: "#/allOf/1/else/properties/sections/type",
                      keyword: "type",
                      params: { type: "object" },
                      message: "must be object",
                    },
                  ];
                  return false;
                }
              }
            }
          }
          var _valid2 = _errs27 === errors;
          valid7 = _valid2;
          if (valid7) {
            if (props2 !== true) {
              props2 = props2 || {};
              props2.sections = true;
            }
          }
          ifClause0 = "else";
        }
        if (!valid7) {
          const err12 = {
            instancePath,
            schemaPath: "#/allOf/1/if",
            keyword: "if",
            params: { failingKeyword: ifClause0 },
            message: 'must match "' + ifClause0 + '" schema',
          };
          if (vErrors === null) {
            vErrors = [err12];
          } else {
            vErrors.push(err12);
          }
          errors++;
          validate52.errors = vErrors;
          return false;
        }
        var valid3 = _errs18 === errors;
        if (valid3) {
          if (props0 !== true && props2 !== undefined) {
            if (props2 === true) {
              props0 = true;
            } else {
              props0 = props0 || {};
              Object.assign(props0, props2);
            }
          }
        }
      }
    }
    if (errors === 0) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing3;
        if (
          ((data.schemaVersion === undefined ||
            !func0.call(data, "schemaVersion")) &&
            (missing3 = "schemaVersion")) ||
          ((data.project === undefined || !func0.call(data, "project")) &&
            (missing3 = "project")) ||
          ((data.projectUrl === undefined || !func0.call(data, "projectUrl")) &&
            (missing3 = "projectUrl")) ||
          ((data.taskId === undefined || !func0.call(data, "taskId")) &&
            (missing3 = "taskId")) ||
          ((data.analysisId === undefined || !func0.call(data, "analysisId")) &&
            (missing3 = "analysisId")) ||
          ((data.exportedAt === undefined || !func0.call(data, "exportedAt")) &&
            (missing3 = "exportedAt")) ||
          ((data.defaultBranch === undefined ||
            !func0.call(data, "defaultBranch")) &&
            (missing3 = "defaultBranch")) ||
          ((data.commit === undefined || !func0.call(data, "commit")) &&
            (missing3 = "commit")) ||
          ((data.shaSource === undefined || !func0.call(data, "shaSource")) &&
            (missing3 = "shaSource")) ||
          ((data.verificationMethod === undefined ||
            !func0.call(data, "verificationMethod")) &&
            (missing3 = "verificationMethod")) ||
          ((data.qualityGate === undefined ||
            !func0.call(data, "qualityGate")) &&
            (missing3 = "qualityGate")) ||
          ((data.measures === undefined || !func0.call(data, "measures")) &&
            (missing3 = "measures")) ||
          ((data.issues === undefined || !func0.call(data, "issues")) &&
            (missing3 = "issues")) ||
          ((data.hotspots === undefined || !func0.call(data, "hotspots")) &&
            (missing3 = "hotspots")) ||
          ((data.sections === undefined || !func0.call(data, "sections")) &&
            (missing3 = "sections"))
        ) {
          validate52.errors = [
            {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: { missingProperty: missing3 },
              message: "must have required property '" + missing3 + "'",
            },
          ];
          return false;
        } else {
          const _errs31 = errors;
          for (const key0 of Object.keys(data)) {
            if (!func0.call(schema19.properties, key0)) {
              validate52.errors = [
                {
                  instancePath,
                  schemaPath: "#/additionalProperties",
                  keyword: "additionalProperties",
                  params: { additionalProperty: key0 },
                  message: "must NOT have additional properties",
                },
              ];
              return false;
            }
          }
          if (_errs31 === errors) {
            if (
              data.schemaVersion !== undefined &&
              func0.call(data, "schemaVersion")
            ) {
              const _errs32 = errors;
              if ("1.0.0" !== data.schemaVersion) {
                validate52.errors = [
                  {
                    instancePath: instancePath + "/schemaVersion",
                    schemaPath: "#/properties/schemaVersion/const",
                    keyword: "const",
                    params: { allowedValue: "1.0.0" },
                    message: "must be equal to constant",
                  },
                ];
                return false;
              }
              var valid13 = _errs32 === errors;
            } else {
              var valid13 = true;
            }
            if (valid13) {
              if (data.project !== undefined && func0.call(data, "project")) {
                let data17 = data.project;
                const _errs33 = errors;
                if (errors === _errs33) {
                  if (typeof data17 === "string") {
                    if (func65(data17) > 400) {
                      validate52.errors = [
                        {
                          instancePath: instancePath + "/project",
                          schemaPath: "#/properties/project/maxLength",
                          keyword: "maxLength",
                          params: { limit: 400 },
                          message: "must NOT have more than 400 characters",
                        },
                      ];
                      return false;
                    } else {
                      if (func65(data17) < 1) {
                        validate52.errors = [
                          {
                            instancePath: instancePath + "/project",
                            schemaPath: "#/properties/project/minLength",
                            keyword: "minLength",
                            params: { limit: 1 },
                            message: "must NOT have fewer than 1 characters",
                          },
                        ];
                        return false;
                      } else {
                        if (!pattern6.test(data17)) {
                          validate52.errors = [
                            {
                              instancePath: instancePath + "/project",
                              schemaPath: "#/properties/project/pattern",
                              keyword: "pattern",
                              params: { pattern: "^[A-Za-z0-9_.:-]+$" },
                              message:
                                'must match pattern "' +
                                "^[A-Za-z0-9_.:-]+$" +
                                '"',
                            },
                          ];
                          return false;
                        }
                      }
                    }
                  } else {
                    validate52.errors = [
                      {
                        instancePath: instancePath + "/project",
                        schemaPath: "#/properties/project/type",
                        keyword: "type",
                        params: { type: "string" },
                        message: "must be string",
                      },
                    ];
                    return false;
                  }
                }
                var valid13 = _errs33 === errors;
              } else {
                var valid13 = true;
              }
              if (valid13) {
                if (
                  data.projectUrl !== undefined &&
                  func0.call(data, "projectUrl")
                ) {
                  let data18 = data.projectUrl;
                  const _errs35 = errors;
                  if (errors === _errs35) {
                    if (typeof data18 === "string") {
                      if (func65(data18) > 1200) {
                        validate52.errors = [
                          {
                            instancePath: instancePath + "/projectUrl",
                            schemaPath: "#/properties/projectUrl/maxLength",
                            keyword: "maxLength",
                            params: { limit: 1200 },
                            message: "must NOT have more than 1200 characters",
                          },
                        ];
                        return false;
                      } else {
                        if (func65(data18) < 1) {
                          validate52.errors = [
                            {
                              instancePath: instancePath + "/projectUrl",
                              schemaPath: "#/properties/projectUrl/minLength",
                              keyword: "minLength",
                              params: { limit: 1 },
                              message: "must NOT have fewer than 1 characters",
                            },
                          ];
                          return false;
                        } else {
                          if (!pattern7.test(data18)) {
                            validate52.errors = [
                              {
                                instancePath: instancePath + "/projectUrl",
                                schemaPath: "#/properties/projectUrl/pattern",
                                keyword: "pattern",
                                params: {
                                  pattern:
                                    "^https://sonarcloud\\.io/project/overview\\?id=[A-Za-z0-9_.:%-]+$",
                                },
                                message:
                                  'must match pattern "' +
                                  "^https://sonarcloud\\.io/project/overview\\?id=[A-Za-z0-9_.:%-]+$" +
                                  '"',
                              },
                            ];
                            return false;
                          }
                        }
                      }
                    } else {
                      validate52.errors = [
                        {
                          instancePath: instancePath + "/projectUrl",
                          schemaPath: "#/properties/projectUrl/type",
                          keyword: "type",
                          params: { type: "string" },
                          message: "must be string",
                        },
                      ];
                      return false;
                    }
                  }
                  var valid13 = _errs35 === errors;
                } else {
                  var valid13 = true;
                }
                if (valid13) {
                  if (data.taskId !== undefined && func0.call(data, "taskId")) {
                    const _errs37 = errors;
                    if (
                      !validate65(data.taskId, {
                        instancePath: instancePath + "/taskId",
                        parentData: data,
                        parentDataProperty: "taskId",
                        rootData,
                        dynamicAnchors,
                      })
                    ) {
                      vErrors =
                        vErrors === null
                          ? validate65.errors
                          : vErrors.concat(validate65.errors);
                      errors = vErrors.length;
                    }
                    var valid13 = _errs37 === errors;
                  } else {
                    var valid13 = true;
                  }
                  if (valid13) {
                    if (
                      data.analysisId !== undefined &&
                      func0.call(data, "analysisId")
                    ) {
                      const _errs38 = errors;
                      if (
                        !validate65(data.analysisId, {
                          instancePath: instancePath + "/analysisId",
                          parentData: data,
                          parentDataProperty: "analysisId",
                          rootData,
                          dynamicAnchors,
                        })
                      ) {
                        vErrors =
                          vErrors === null
                            ? validate65.errors
                            : vErrors.concat(validate65.errors);
                        errors = vErrors.length;
                      }
                      var valid13 = _errs38 === errors;
                    } else {
                      var valid13 = true;
                    }
                    if (valid13) {
                      if (
                        data.exportedAt !== undefined &&
                        func0.call(data, "exportedAt")
                      ) {
                        const _errs39 = errors;
                        if (
                          !validate59(data.exportedAt, {
                            instancePath: instancePath + "/exportedAt",
                            parentData: data,
                            parentDataProperty: "exportedAt",
                            rootData,
                            dynamicAnchors,
                          })
                        ) {
                          vErrors =
                            vErrors === null
                              ? validate59.errors
                              : vErrors.concat(validate59.errors);
                          errors = vErrors.length;
                        }
                        var valid13 = _errs39 === errors;
                      } else {
                        var valid13 = true;
                      }
                      if (valid13) {
                        if (
                          data.defaultBranch !== undefined &&
                          func0.call(data, "defaultBranch")
                        ) {
                          const _errs40 = errors;
                          if (
                            !validate53(data.defaultBranch, {
                              instancePath: instancePath + "/defaultBranch",
                              parentData: data,
                              parentDataProperty: "defaultBranch",
                              rootData,
                              dynamicAnchors,
                            })
                          ) {
                            vErrors =
                              vErrors === null
                                ? validate53.errors
                                : vErrors.concat(validate53.errors);
                            errors = vErrors.length;
                          }
                          var valid13 = _errs40 === errors;
                        } else {
                          var valid13 = true;
                        }
                        if (valid13) {
                          if (
                            data.branch !== undefined &&
                            func0.call(data, "branch")
                          ) {
                            const _errs41 = errors;
                            if (
                              !validate53(data.branch, {
                                instancePath: instancePath + "/branch",
                                parentData: data,
                                parentDataProperty: "branch",
                                rootData,
                                dynamicAnchors,
                              })
                            ) {
                              vErrors =
                                vErrors === null
                                  ? validate53.errors
                                  : vErrors.concat(validate53.errors);
                              errors = vErrors.length;
                            }
                            var valid13 = _errs41 === errors;
                          } else {
                            var valid13 = true;
                          }
                          if (valid13) {
                            if (
                              data.pullRequest !== undefined &&
                              func0.call(data, "pullRequest")
                            ) {
                              const _errs42 = errors;
                              if (
                                !validate55(data.pullRequest, {
                                  instancePath: instancePath + "/pullRequest",
                                  parentData: data,
                                  parentDataProperty: "pullRequest",
                                  rootData,
                                  dynamicAnchors,
                                })
                              ) {
                                vErrors =
                                  vErrors === null
                                    ? validate55.errors
                                    : vErrors.concat(validate55.errors);
                                errors = vErrors.length;
                              }
                              var valid13 = _errs42 === errors;
                            } else {
                              var valid13 = true;
                            }
                            if (valid13) {
                              if (
                                data.commit !== undefined &&
                                func0.call(data, "commit")
                              ) {
                                const _errs43 = errors;
                                if (
                                  !validate57(data.commit, {
                                    instancePath: instancePath + "/commit",
                                    parentData: data,
                                    parentDataProperty: "commit",
                                    rootData,
                                    dynamicAnchors,
                                  })
                                ) {
                                  vErrors =
                                    vErrors === null
                                      ? validate57.errors
                                      : vErrors.concat(validate57.errors);
                                  errors = vErrors.length;
                                }
                                var valid13 = _errs43 === errors;
                              } else {
                                var valid13 = true;
                              }
                              if (valid13) {
                                if (
                                  data.shaSource !== undefined &&
                                  func0.call(data, "shaSource")
                                ) {
                                  let data26 = data.shaSource;
                                  const _errs44 = errors;
                                  if (typeof data26 !== "string") {
                                    validate52.errors = [
                                      {
                                        instancePath:
                                          instancePath + "/shaSource",
                                        schemaPath:
                                          "#/properties/shaSource/type",
                                        keyword: "type",
                                        params: { type: "string" },
                                        message: "must be string",
                                      },
                                    ];
                                    return false;
                                  }
                                  if (!(
                                    data26 === "github.sha" ||
                                    data26 ===
                                      "github.event.pull_request.head.sha"
                                  )) {
                                    validate52.errors = [
                                      {
                                        instancePath:
                                          instancePath + "/shaSource",
                                        schemaPath:
                                          "#/properties/shaSource/enum",
                                        keyword: "enum",
                                        params: {
                                          allowedValues:
                                            schema19.properties.shaSource.enum,
                                        },
                                        message:
                                          "must be equal to one of the allowed values",
                                      },
                                    ];
                                    return false;
                                  }
                                  var valid13 = _errs44 === errors;
                                } else {
                                  var valid13 = true;
                                }
                                if (valid13) {
                                  if (
                                    data.checkoutSha !== undefined &&
                                    func0.call(data, "checkoutSha")
                                  ) {
                                    const _errs46 = errors;
                                    if (
                                      !validate57(data.checkoutSha, {
                                        instancePath:
                                          instancePath + "/checkoutSha",
                                        parentData: data,
                                        parentDataProperty: "checkoutSha",
                                        rootData,
                                        dynamicAnchors,
                                      })
                                    ) {
                                      vErrors =
                                        vErrors === null
                                          ? validate57.errors
                                          : vErrors.concat(validate57.errors);
                                      errors = vErrors.length;
                                    }
                                    var valid13 = _errs46 === errors;
                                  } else {
                                    var valid13 = true;
                                  }
                                  if (valid13) {
                                    if (
                                      data.observedRevision !== undefined &&
                                      func0.call(data, "observedRevision")
                                    ) {
                                      const _errs47 = errors;
                                      if (
                                        !validate57(data.observedRevision, {
                                          instancePath:
                                            instancePath + "/observedRevision",
                                          parentData: data,
                                          parentDataProperty:
                                            "observedRevision",
                                          rootData,
                                          dynamicAnchors,
                                        })
                                      ) {
                                        vErrors =
                                          vErrors === null
                                            ? validate57.errors
                                            : vErrors.concat(validate57.errors);
                                        errors = vErrors.length;
                                      }
                                      var valid13 = _errs47 === errors;
                                    } else {
                                      var valid13 = true;
                                    }
                                    if (valid13) {
                                      if (
                                        data.verificationMethod !== undefined &&
                                        func0.call(data, "verificationMethod")
                                      ) {
                                        let data29 = data.verificationMethod;
                                        const _errs48 = errors;
                                        if (typeof data29 !== "string") {
                                          validate52.errors = [
                                            {
                                              instancePath:
                                                instancePath +
                                                "/verificationMethod",
                                              schemaPath:
                                                "#/properties/verificationMethod/type",
                                              keyword: "type",
                                              params: { type: "string" },
                                              message: "must be string",
                                            },
                                          ];
                                          return false;
                                        }
                                        if (!(
                                          data29 === "analysis-id" ||
                                          data29 === "pr-head-and-date"
                                        )) {
                                          validate52.errors = [
                                            {
                                              instancePath:
                                                instancePath +
                                                "/verificationMethod",
                                              schemaPath:
                                                "#/properties/verificationMethod/enum",
                                              keyword: "enum",
                                              params: {
                                                allowedValues:
                                                  schema19.properties
                                                    .verificationMethod.enum,
                                              },
                                              message:
                                                "must be equal to one of the allowed values",
                                            },
                                          ];
                                          return false;
                                        }
                                        var valid13 = _errs48 === errors;
                                      } else {
                                        var valid13 = true;
                                      }
                                      if (valid13) {
                                        if (
                                          data.analysisDate !== undefined &&
                                          func0.call(data, "analysisDate")
                                        ) {
                                          const _errs50 = errors;
                                          if (
                                            !validate59(data.analysisDate, {
                                              instancePath:
                                                instancePath + "/analysisDate",
                                              parentData: data,
                                              parentDataProperty:
                                                "analysisDate",
                                              rootData,
                                              dynamicAnchors,
                                            })
                                          ) {
                                            vErrors =
                                              vErrors === null
                                                ? validate59.errors
                                                : vErrors.concat(
                                                    validate59.errors,
                                                  );
                                            errors = vErrors.length;
                                          }
                                          var valid13 = _errs50 === errors;
                                        } else {
                                          var valid13 = true;
                                        }
                                        if (valid13) {
                                          if (
                                            data.qualityGate !== undefined &&
                                            func0.call(data, "qualityGate")
                                          ) {
                                            const _errs51 = errors;
                                            if (
                                              !validate76(data.qualityGate, {
                                                instancePath:
                                                  instancePath + "/qualityGate",
                                                parentData: data,
                                                parentDataProperty:
                                                  "qualityGate",
                                                rootData,
                                                dynamicAnchors,
                                              })
                                            ) {
                                              vErrors =
                                                vErrors === null
                                                  ? validate76.errors
                                                  : vErrors.concat(
                                                      validate76.errors,
                                                    );
                                              errors = vErrors.length;
                                            }
                                            var valid13 = _errs51 === errors;
                                          } else {
                                            var valid13 = true;
                                          }
                                          if (valid13) {
                                            if (
                                              data.measures !== undefined &&
                                              func0.call(data, "measures")
                                            ) {
                                              let data32 = data.measures;
                                              const _errs52 = errors;
                                              if (errors === _errs52) {
                                                if (Array.isArray(data32)) {
                                                  var valid14 = true;
                                                  const len0 = data32.length;
                                                  for (
                                                    let i0 = 0;
                                                    i0 < len0;
                                                    i0++
                                                  ) {
                                                    const _errs54 = errors;
                                                    if (
                                                      !validate88(data32[i0], {
                                                        instancePath:
                                                          instancePath +
                                                          "/measures/" +
                                                          i0,
                                                        parentData: data32,
                                                        parentDataProperty: i0,
                                                        rootData,
                                                        dynamicAnchors,
                                                      })
                                                    ) {
                                                      vErrors =
                                                        vErrors === null
                                                          ? validate88.errors
                                                          : vErrors.concat(
                                                              validate88.errors,
                                                            );
                                                      errors = vErrors.length;
                                                    }
                                                    var valid14 =
                                                      _errs54 === errors;
                                                    if (!valid14) {
                                                      break;
                                                    }
                                                  }
                                                } else {
                                                  validate52.errors = [
                                                    {
                                                      instancePath:
                                                        instancePath +
                                                        "/measures",
                                                      schemaPath:
                                                        "#/properties/measures/type",
                                                      keyword: "type",
                                                      params: { type: "array" },
                                                      message: "must be array",
                                                    },
                                                  ];
                                                  return false;
                                                }
                                              }
                                              var valid13 = _errs52 === errors;
                                            } else {
                                              var valid13 = true;
                                            }
                                            if (valid13) {
                                              if (
                                                data.issues !== undefined &&
                                                func0.call(data, "issues")
                                              ) {
                                                let data34 = data.issues;
                                                const _errs55 = errors;
                                                if (errors === _errs55) {
                                                  if (Array.isArray(data34)) {
                                                    var valid15 = true;
                                                    const len1 = data34.length;
                                                    for (
                                                      let i1 = 0;
                                                      i1 < len1;
                                                      i1++
                                                    ) {
                                                      const _errs57 = errors;
                                                      if (
                                                        !validate94(
                                                          data34[i1],
                                                          {
                                                            instancePath:
                                                              instancePath +
                                                              "/issues/" +
                                                              i1,
                                                            parentData: data34,
                                                            parentDataProperty:
                                                              i1,
                                                            rootData,
                                                            dynamicAnchors,
                                                          },
                                                        )
                                                      ) {
                                                        vErrors =
                                                          vErrors === null
                                                            ? validate94.errors
                                                            : vErrors.concat(
                                                                validate94.errors,
                                                              );
                                                        errors = vErrors.length;
                                                      }
                                                      var valid15 =
                                                        _errs57 === errors;
                                                      if (!valid15) {
                                                        break;
                                                      }
                                                    }
                                                  } else {
                                                    validate52.errors = [
                                                      {
                                                        instancePath:
                                                          instancePath +
                                                          "/issues",
                                                        schemaPath:
                                                          "#/properties/issues/type",
                                                        keyword: "type",
                                                        params: {
                                                          type: "array",
                                                        },
                                                        message:
                                                          "must be array",
                                                      },
                                                    ];
                                                    return false;
                                                  }
                                                }
                                                var valid13 =
                                                  _errs55 === errors;
                                              } else {
                                                var valid13 = true;
                                              }
                                              if (valid13) {
                                                if (
                                                  data.hotspots !== undefined &&
                                                  func0.call(data, "hotspots")
                                                ) {
                                                  let data36 = data.hotspots;
                                                  const _errs58 = errors;
                                                  if (
                                                    !Array.isArray(data36) &&
                                                    data36 !== null
                                                  ) {
                                                    validate52.errors = [
                                                      {
                                                        instancePath:
                                                          instancePath +
                                                          "/hotspots",
                                                        schemaPath:
                                                          "#/properties/hotspots/type",
                                                        keyword: "type",
                                                        params: {
                                                          type: schema19
                                                            .properties.hotspots
                                                            .type,
                                                        },
                                                        message:
                                                          "must be array,null",
                                                      },
                                                    ];
                                                    return false;
                                                  }
                                                  if (errors === _errs58) {
                                                    if (Array.isArray(data36)) {
                                                      var valid16 = true;
                                                      const len2 =
                                                        data36.length;
                                                      for (
                                                        let i2 = 0;
                                                        i2 < len2;
                                                        i2++
                                                      ) {
                                                        const _errs60 = errors;
                                                        if (
                                                          !validate112(
                                                            data36[i2],
                                                            {
                                                              instancePath:
                                                                instancePath +
                                                                "/hotspots/" +
                                                                i2,
                                                              parentData:
                                                                data36,
                                                              parentDataProperty:
                                                                i2,
                                                              rootData,
                                                              dynamicAnchors,
                                                            },
                                                          )
                                                        ) {
                                                          vErrors =
                                                            vErrors === null
                                                              ? validate112.errors
                                                              : vErrors.concat(
                                                                  validate112.errors,
                                                                );
                                                          errors =
                                                            vErrors.length;
                                                        }
                                                        var valid16 =
                                                          _errs60 === errors;
                                                        if (!valid16) {
                                                          break;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid13 =
                                                    _errs58 === errors;
                                                } else {
                                                  var valid13 = true;
                                                }
                                                if (valid13) {
                                                  if (
                                                    data.sections !==
                                                      undefined &&
                                                    func0.call(data, "sections")
                                                  ) {
                                                    let data38 = data.sections;
                                                    const _errs61 = errors;
                                                    if (errors === _errs61) {
                                                      if (
                                                        data38 &&
                                                        typeof data38 ==
                                                          "object" &&
                                                        !Array.isArray(data38)
                                                      ) {
                                                        let missing4;
                                                        if (
                                                          ((data38.measures ===
                                                            undefined ||
                                                            !func0.call(
                                                              data38,
                                                              "measures",
                                                            )) &&
                                                            (missing4 =
                                                              "measures")) ||
                                                          ((data38.issues ===
                                                            undefined ||
                                                            !func0.call(
                                                              data38,
                                                              "issues",
                                                            )) &&
                                                            (missing4 =
                                                              "issues")) ||
                                                          ((data38.hotspots ===
                                                            undefined ||
                                                            !func0.call(
                                                              data38,
                                                              "hotspots",
                                                            )) &&
                                                            (missing4 =
                                                              "hotspots"))
                                                        ) {
                                                          validate52.errors = [
                                                            {
                                                              instancePath:
                                                                instancePath +
                                                                "/sections",
                                                              schemaPath:
                                                                "#/properties/sections/required",
                                                              keyword:
                                                                "required",
                                                              params: {
                                                                missingProperty:
                                                                  missing4,
                                                              },
                                                              message:
                                                                "must have required property '" +
                                                                missing4 +
                                                                "'",
                                                            },
                                                          ];
                                                          return false;
                                                        } else {
                                                          const _errs63 =
                                                            errors;
                                                          for (const key1 of Object.keys(
                                                            data38,
                                                          )) {
                                                            if (!(
                                                              key1 ===
                                                                "measures" ||
                                                              key1 ===
                                                                "issues" ||
                                                              key1 ===
                                                                "hotspots"
                                                            )) {
                                                              validate52.errors =
                                                                [
                                                                  {
                                                                    instancePath:
                                                                      instancePath +
                                                                      "/sections",
                                                                    schemaPath:
                                                                      "#/properties/sections/additionalProperties",
                                                                    keyword:
                                                                      "additionalProperties",
                                                                    params: {
                                                                      additionalProperty:
                                                                        key1,
                                                                    },
                                                                    message:
                                                                      "must NOT have additional properties",
                                                                  },
                                                                ];
                                                              return false;
                                                            }
                                                          }
                                                          if (
                                                            _errs63 === errors
                                                          ) {
                                                            if (
                                                              data38.measures !==
                                                                undefined &&
                                                              func0.call(
                                                                data38,
                                                                "measures",
                                                              )
                                                            ) {
                                                              const _errs64 =
                                                                errors;
                                                              if (
                                                                !validate63(
                                                                  data38.measures,
                                                                  {
                                                                    instancePath:
                                                                      instancePath +
                                                                      "/sections/measures",
                                                                    parentData:
                                                                      data38,
                                                                    parentDataProperty:
                                                                      "measures",
                                                                    rootData,
                                                                    dynamicAnchors,
                                                                  },
                                                                )
                                                              ) {
                                                                vErrors =
                                                                  vErrors ===
                                                                  null
                                                                    ? validate63.errors
                                                                    : vErrors.concat(
                                                                        validate63.errors,
                                                                      );
                                                                errors =
                                                                  vErrors.length;
                                                              }
                                                              var valid17 =
                                                                _errs64 ===
                                                                errors;
                                                            } else {
                                                              var valid17 = true;
                                                            }
                                                            if (valid17) {
                                                              if (
                                                                data38.issues !==
                                                                  undefined &&
                                                                func0.call(
                                                                  data38,
                                                                  "issues",
                                                                )
                                                              ) {
                                                                const _errs65 =
                                                                  errors;
                                                                if (
                                                                  !validate63(
                                                                    data38.issues,
                                                                    {
                                                                      instancePath:
                                                                        instancePath +
                                                                        "/sections/issues",
                                                                      parentData:
                                                                        data38,
                                                                      parentDataProperty:
                                                                        "issues",
                                                                      rootData,
                                                                      dynamicAnchors,
                                                                    },
                                                                  )
                                                                ) {
                                                                  vErrors =
                                                                    vErrors ===
                                                                    null
                                                                      ? validate63.errors
                                                                      : vErrors.concat(
                                                                          validate63.errors,
                                                                        );
                                                                  errors =
                                                                    vErrors.length;
                                                                }
                                                                var valid17 =
                                                                  _errs65 ===
                                                                  errors;
                                                              } else {
                                                                var valid17 = true;
                                                              }
                                                              if (valid17) {
                                                                if (
                                                                  data38.hotspots !==
                                                                    undefined &&
                                                                  func0.call(
                                                                    data38,
                                                                    "hotspots",
                                                                  )
                                                                ) {
                                                                  let data41 =
                                                                    data38.hotspots;
                                                                  const _errs66 =
                                                                    errors;
                                                                  const _errs67 =
                                                                    errors;
                                                                  let valid18 = false;
                                                                  let passing1 =
                                                                    null;
                                                                  const _errs68 =
                                                                    errors;
                                                                  if (
                                                                    !validate63(
                                                                      data41,
                                                                      {
                                                                        instancePath:
                                                                          instancePath +
                                                                          "/sections/hotspots",
                                                                        parentData:
                                                                          data38,
                                                                        parentDataProperty:
                                                                          "hotspots",
                                                                        rootData,
                                                                        dynamicAnchors,
                                                                      },
                                                                    )
                                                                  ) {
                                                                    vErrors =
                                                                      vErrors ===
                                                                      null
                                                                        ? validate63.errors
                                                                        : vErrors.concat(
                                                                            validate63.errors,
                                                                          );
                                                                    errors =
                                                                      vErrors.length;
                                                                  }
                                                                  var _valid3 =
                                                                    _errs68 ===
                                                                    errors;
                                                                  if (_valid3) {
                                                                    valid18 = true;
                                                                    passing1 = 0;
                                                                  }
                                                                  const _errs69 =
                                                                    errors;
                                                                  if (
                                                                    !validate61(
                                                                      data41,
                                                                      {
                                                                        instancePath:
                                                                          instancePath +
                                                                          "/sections/hotspots",
                                                                        parentData:
                                                                          data38,
                                                                        parentDataProperty:
                                                                          "hotspots",
                                                                        rootData,
                                                                        dynamicAnchors,
                                                                      },
                                                                    )
                                                                  ) {
                                                                    vErrors =
                                                                      vErrors ===
                                                                      null
                                                                        ? validate61.errors
                                                                        : vErrors.concat(
                                                                            validate61.errors,
                                                                          );
                                                                    errors =
                                                                      vErrors.length;
                                                                  }
                                                                  var _valid3 =
                                                                    _errs69 ===
                                                                    errors;
                                                                  if (
                                                                    _valid3 &&
                                                                    valid18
                                                                  ) {
                                                                    valid18 = false;
                                                                    passing1 = [
                                                                      passing1,
                                                                      1,
                                                                    ];
                                                                  } else {
                                                                    if (
                                                                      _valid3
                                                                    ) {
                                                                      valid18 = true;
                                                                      passing1 = 1;
                                                                    }
                                                                  }
                                                                  if (
                                                                    !valid18
                                                                  ) {
                                                                    const err13 =
                                                                      {
                                                                        instancePath:
                                                                          instancePath +
                                                                          "/sections/hotspots",
                                                                        schemaPath:
                                                                          "#/properties/sections/properties/hotspots/oneOf",
                                                                        keyword:
                                                                          "oneOf",
                                                                        params:
                                                                          {
                                                                            passingSchemas:
                                                                              passing1,
                                                                          },
                                                                        message:
                                                                          "must match exactly one schema in oneOf",
                                                                      };
                                                                    if (
                                                                      vErrors ===
                                                                      null
                                                                    ) {
                                                                      vErrors =
                                                                        [err13];
                                                                    } else {
                                                                      vErrors.push(
                                                                        err13,
                                                                      );
                                                                    }
                                                                    errors++;
                                                                    validate52.errors =
                                                                      vErrors;
                                                                    return false;
                                                                  } else {
                                                                    errors =
                                                                      _errs67;
                                                                    if (
                                                                      vErrors !==
                                                                      null
                                                                    ) {
                                                                      if (
                                                                        _errs67
                                                                      ) {
                                                                        vErrors.length =
                                                                          _errs67;
                                                                      } else {
                                                                        vErrors =
                                                                          null;
                                                                      }
                                                                    }
                                                                  }
                                                                  var valid17 =
                                                                    _errs66 ===
                                                                    errors;
                                                                } else {
                                                                  var valid17 = true;
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      } else {
                                                        validate52.errors = [
                                                          {
                                                            instancePath:
                                                              instancePath +
                                                              "/sections",
                                                            schemaPath:
                                                              "#/properties/sections/type",
                                                            keyword: "type",
                                                            params: {
                                                              type: "object",
                                                            },
                                                            message:
                                                              "must be object",
                                                          },
                                                        ];
                                                        return false;
                                                      }
                                                    }
                                                    var valid13 =
                                                      _errs61 === errors;
                                                  } else {
                                                    var valid13 = true;
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        validate52.errors = [
          {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: { type: "object" },
            message: "must be object",
          },
        ];
        return false;
      }
    }
    validate52.errors = vErrors;
    return errors === 0;
  }
  validate52.evaluated = {
    props: true,
    dynamicProps: false,
    dynamicItems: false,
  };
  return schema;
}

var schemaExports = requireSchema();

function checkCollection(keys, total) {
  if (keys.length !== total || new Set(keys).size !== total) {
    throw new Error(
      "Report collection contains duplicate keys or an incorrect total",
    );
  }
}
/** Validate parsed JSON without including untrusted report content in diagnostics. */
function validateReport(data) {
  if (!schemaExports.matchesSchema(data)) {
    throw new Error("Report does not match the v1 JSON Schema");
  }
  const {
    project,
    commit,
    observedRevision,
    sections,
    measures,
    issues,
    hotspots,
  } = data;
  if (
    data.projectUrl !==
    `https://sonarcloud.io/project/overview?id=${encodeURIComponent(project)}`
  ) {
    throw new Error("Project URL does not match the project key");
  }
  if (observedRevision !== undefined && observedRevision !== commit) {
    throw new Error("Observed revision does not match the expected commit");
  }
  checkCollection(
    measures.map((m) => m.metric),
    sections.measures.total,
  );
  checkCollection(
    issues.map((issue) => issue.key),
    sections.issues.total,
  );
  if (data.branch === data.defaultBranch) {
    if (hotspots === null || sections.hotspots.status !== "complete") {
      throw new Error("Default branch requires a complete hotspot search");
    }
    checkCollection(
      hotspots.map((hotspot) => hotspot.key),
      sections.hotspots.total,
    );
  } else if (hotspots !== null) {
    throw new Error("Hotspot scope is unverified outside the default branch");
  }
  return data;
}

export { validateReport };
