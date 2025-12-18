
module.exports = function(data) {
  const mandatory = [
    "policyNumber","policyHolder","dateOfLoss",
    "location","description","claimType","estimatedDamage"
  ];
  return mandatory.filter(f => !data[f]);
};
