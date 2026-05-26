async function enqueueEmail(job) {
  return { queued: true, job };
}

module.exports = { enqueueEmail };
