
function extractFields(text) {
  const get = (k) => {
    const m = text.match(new RegExp(`${k}:\\s*(.*)`));
    return m ? m[1].trim() : null;
  };

  return {
    policyNumber: get("Policy Number"),
    policyHolder: get("Policy Holder"),
    dateOfLoss: get("Date of Loss"),
    time: get("Time"),
    location: get("Location"),
    description: get("Description"),
    claimType: get("Claim Type"),
    estimatedDamage: get("Estimated Damage") ? Number(get("Estimated Damage")) : null
  };
}
module.exports = extractFields;
