// 안 읽은 메시지 표시: 보낸 사람 code 집합. 대화창을 열면(포커스) 비운다.
// electron 을 require 하지 않는 순수 모듈(app.test 용).

/**
 * 새 메시지 한 줄을 반영한 다음 집합. 내가 보냈거나 대화창을 보고 있으면 그대로.
 * @param {Set<string>} unread
 * @param {string} from 보낸 사람 code
 * @param {{ me: string, reading: boolean }} context
 * @returns {Set<string>}
 */
function markUnread(unread, from, { me, reading }) {
  if (!from || from === me || reading || unread.has(from)) return unread;
  return new Set([...unread, from]);
}

module.exports = { markUnread };
