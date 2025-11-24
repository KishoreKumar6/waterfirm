"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const MyBill = () => {
  const [billData, setData] = useState(null);
  const [size, setSize] = useState(5);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const router = useRouter();
  const apiEndpointTC = process.env.NEXT_PUBLIC_API_ENDPOINT_TC;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("water-firm");

        const response = await axios.get(
          `${apiEndpointTC}/api/v1/tc/tenant/invoice?page=1&size=${size}`,
          {
            headers: {
              "Content-Type": "application/json",
              "X-App-Id": 2,
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setData(response.data);
      } catch (err) {
        toast.error("Failed to fetch data");
      }
    };

    fetchData();
  }, [size]);

  const handleDownload = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="">
      <Table className={"max-w-7xl mx-auto"}>
        <TableHeader className="border-b border-gray-300 bg-gray-100 dark:bg-[#1c1b22]">
          <TableRow className="border-b border-gray-300">
            <TableHead className="w-[300px] py-5">ID</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Generated AT</TableHead>
            <TableHead className="text-center">ACTION</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-b border-gray-300 py-3">
          {billData?.data?.map((bill, i) => (
            <TableRow key={i} className="py-3">
              <TableCell className="font-medium py-4">{bill.billId}</TableCell>
              <TableCell className="font-medium">{bill.amount}</TableCell>
              <TableCell className="font-medium">
                {new Date(bill.createdAt).toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </TableCell>
              <TableCell className="font-medium flex justify-center ">
                <div className="px-2 py-2 hover:cursor-pointer hover:bg-gray-200 dark:hover:bg-[#1c1b22] rounded-full">
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        aria-label="Open menu"
                        size="icon-sm"
                      >
                        <MoreHorizontalIcon />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-40" align="end">
                      {/* <DropdownMenuLabel>File Actions</DropdownMenuLabel> */}
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          onSelect={() =>
                            router.push(
                              `/tenant/invoice/preview?id=${bill.url}`
                            )
                          }
                        >
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDownload(bill.url)}
                        >
                          Download
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {/* <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Create New File</DialogTitle>
                        <DialogDescription>
                          Provide a name for your new file. Click create when
                          you&apos;re done.
                        </DialogDescription>
                      </DialogHeader>
                      <FieldGroup className="pb-3">
                        <Field>
                          <FieldLabel htmlFor="filename">File Name</FieldLabel>
                          <Input
                            id="filename"
                            name="filename"
                            placeholder="document.txt"
                          />
                        </Field>
                      </FieldGroup>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Create</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog
                    open={showShareDialog}
                    onOpenChange={setShowShareDialog}
                  >
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Share File</DialogTitle>
                        <DialogDescription>
                          Anyone with the link will be able to view this file.
                        </DialogDescription>
                      </DialogHeader>
                      <FieldGroup className="py-3">
                        <Field>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="shadcn@vercel.com"
                            autoComplete="off"
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="message">
                            Message (Optional)
                          </FieldLabel>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Check out this file"
                          />
                        </Field>
                      </FieldGroup>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Send Invite</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog> */}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="bg-white dark:bg-[#1c1b22]">
            <TableCell colSpan={5} className="text-right py-3">
              <div className="inline-flex items-center gap-2">
                <p>Rows per page:</p>
                <DropdownMenu>
                  <DropdownMenuTrigger className="px-2 py-1 border rounded-md">
                    {size}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {[5, 10, 15, 20, 50, 100].map((num) => (
                      <DropdownMenuItem key={num} onClick={() => setSize(num)}>
                        {num}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <p className="ml-10 mr-10">1-1 of {billData?.total}</p>
                <div className="flex gap-5">
                  <img
                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMi43MjcgMy42ODdhMSAxIDAgMSAwLTEuNDU0LTEuMzc0bC04LjUgOWExIDEgMCAwIDAgMCAxLjM3NGw4LjUgOS4wMDFhMSAxIDAgMSAwIDEuNDU0LTEuMzczTDQuODc1IDEyeiIvPjwvc3ZnPg=="
                    className="w-4"
                  />
                  <img
                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDEyIDI0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEwLjE1NyAxMi43MTFMNC41IDE4LjM2OGwtMS40MTQtMS40MTRsNC45NS00Ljk1bC00Ljk1LTQuOTVMNC41IDUuNjRsNS42NTcgNS42NTdhMSAxIDAgMCAxIDAgMS40MTQiLz48L3N2Zz4="
                    className="w-3 text-gray-400"
                  />
                </div>
              </div>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default MyBill;
