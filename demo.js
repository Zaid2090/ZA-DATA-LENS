/* Original, synthetic data; no real identities. */
window.DEMO_DATA = {
  csv: `record_id,department,status,email,start_date,budget,approval_reference
DEMO-001,Operations,Active,team01@example.test,2026-01-12,8500,APP-001
DEMO-002,Finance,Active,team02@example.test,2026-02-28,12000,APP-002
DEMO-003,IT,Pending,team03@example.test,2026-03-11,15000,
DEMO-004,IT,Active,team04@example.test,2026-04-02,21000,APP-004
DEMO-005,Operations,Active,invalid-email,2026-05-16,8000,APP-005
DEMO-006,Finance,Closed,team06@example.test,2026-02-30,16000,
DEMO-007,IT,Active,team07@example.test,2026-07-01,-200,APP-007
DEMO-008,Operations,Pending,team08@example.test,2026-08-04,9100,
DEMO-008,Operations,Active,team09@example.test,2026-09-13,9100,
DEMO-010,Finance,Active,,2026-10-15,14100,APP-010
DEMO-011,IT,Unknown,team11@example.test,2026-11-14,1400,
DEMO-012,Operations,Active,team12@example.test,2026-12-11,17000,APP-012
DEMO-013,Finance,Closed,team13@example.test,2026-01-30,1900,
DEMO-014,IT,Active,team14@example.test,2026-02-15,9000,APP-014
DEMO-015,Operations,Pending,team15@example.test,2026-03-10,7000,
DEMO-016,Finance,Active,team16@example.test,2026-04-07,13000,APP-016
DEMO-017,IT,Active,team17@example.test,2026-05-22,9999999,APP-017
DEMO-018,Operations,Closed,team18@example.test,2026-06-09,10000,
DEMO-019,,Active,team19@example.test,2026-07-18,4500,APP-019
DEMO-020,Finance,Active,team20@example.test,2026-08-19,5600,APP-020`,
  rules:[
    {id:"R01",type:"required",field:"record_id"},
    {id:"R02",type:"unique",field:"record_id"},
    {id:"R03",type:"required",field:"department"},
    {id:"R04",type:"required",field:"email"},
    {id:"R05",type:"email",field:"email"},
    {id:"R06",type:"date",field:"start_date"},
    {id:"R07",type:"range",field:"budget",min:"0",max:"1000000"},
    {id:"R08",type:"allowed",field:"status",values:["Active","Pending","Closed"]},
    {id:"R09",type:"conditional",field:"approval_reference",whenField:"status",whenValue:"Active"}
  ]
};
