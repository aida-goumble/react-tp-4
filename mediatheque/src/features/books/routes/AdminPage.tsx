import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Panel } from "@/shared/ui/Panel";
import { BookForm } from "../components/BookForm";

export default function AdminPage() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <Panel title="Administration">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Nouveau livre</Button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Nouveau livre</DialogTitle>
          </DialogHeader>
          <BookForm
            onCreated={(book) => {
              setOpen(false);
              navigate(`/catalogue/${book.id}`);
            }}
          />
        </DialogContent>
      </Dialog>
    </Panel>
  );
}
