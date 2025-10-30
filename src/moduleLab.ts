const fullName = "udin";

function getFullName(firstName: string, lastName: string): string {
  return "Hallo ... " + firstName + lastName + " Apakabar?";
}

// Boleh gini, atau kasih export sebelum nama funct / variable yang mau di export
export { fullName, getFullName };
