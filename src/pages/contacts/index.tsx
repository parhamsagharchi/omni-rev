import ContactsFilters from "./components/filter";
import ContactsTable from "./components/table";
import { useContactsController } from "./contacts.hooks";

export default function ContactsPage() {
  const ctrl = useContactsController();

  return (
    <div className="space-y-4">
      <ContactsFilters ctrl={ctrl} />
      <ContactsTable ctrl={ctrl} />
    </div>
  );
}
