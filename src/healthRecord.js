class HealthMetricNode {
  constructor(value){
    this.value = value;
    this.next = null;
  }
}

function buildHealthRecord(values) {
  if(values.length === 0){
    return null;
  }

  let head = new HealthMetricNode(values[0]);
  let current = head;

  for(let i = 1; i < values.length; i++) {
    current.next = new HealthMetricNode(values[i]);
    current = current.next;
  }

  return head;
}

function reverseList(head) {
  let prev = null;
  let curr = head;

  while(curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  return prev;
}

function isHealthRecordSymmetric(head) {
  if(!head || !head.next) {
    return true;
  }

  let slow = head;
  let fast = head;

  while(fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  let left = head;
  let right = reverseList(fast ? slow.next : slow);

  while(right) {
    if(left.value !== right.value){
      return false
    }
    left = left.next;
    right = right.next;
  }
  return true;
}

module.exports = {HealthMetricNode, buildHealthRecord, isHealthRecordSymmetric};