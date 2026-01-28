function filterMembers() {
  const selectedDept = document.getElementById("department").value;
  const members = document.querySelectorAll("#memberList li");

  members.forEach(member => {
    const dept = member.getAttribute("data-dept");

    if (selectedDept === "all" || dept === selectedDept) {
      member.style.display = "block";
    } else {
      member.style.display = "none";
    }
  });
}
