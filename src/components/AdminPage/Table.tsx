import { Ellipsis, Plus, SquarePen, Trash } from "lucide-react";
import Button from "../button";
import ConfirmModal from "../Modal/ConfirmModal";
import { useState } from "react";
import { toast } from "sonner";

export type TableItem = {
  id: number;
  avatarSrc?: string;
  title: string;
  subtitle?: string;
};

type Props = {
  items: TableItem[];
  heading: string;
  titleLabel?: string;
  subtitleLabel?: string;
  onCreate?: () => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => Promise<boolean>;
  getDeleteBlockReason?: (id: number) => string | null;
  deleteLabel?: string;
  confirmMessage?: string;
  successMessage?: string;
  headingClassName?: string;
};

export default function Table({
  items,
  heading,
  titleLabel = "نام",
  subtitleLabel = "توضیح",
  onCreate,
  onEdit,
  onDelete,
  getDeleteBlockReason,
  deleteLabel = "حذف",
  headingClassName = "text-lg font-bold",
  confirmMessage = "آیا از حذف مطمئن هستید؟",
  successMessage = "با موفقیت حذف شد.",
}: Props) {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const hasActions = Boolean(onEdit || onDelete);
  return (
    <>
      <div className="overflow-x-auto bg-blue-50 rounded-xl shadow p-4 mb-4 text-gray-800">
        <div className="mb-3 flex items-center justify-between">
          <h2 className={headingClassName}>{heading}</h2>
          {onCreate && (
            <Button
              type="button"
              onClick={onCreate}
              className="btn btn-sm btn-primary"
            >
              <Plus className="w-4" />
              ساخت
            </Button>
          )}
        </div>
        <table className="table table-fixed w-full">
          {/* head */}
          <thead>
            <tr>
              <th className="w-16 text-gray-800"></th>
              <th className="w-48 text-gray-800">{titleLabel}</th>
              <th className="w-auto text-gray-800">{subtitleLabel}</th>
              {hasActions && (
                <th className="w-50 text-end text-gray-800">عملیات</th>
              )}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={hasActions ? 4 : 3}
                  className="text-center opacity-50 text-gray-800"
                >
                  موردی ثبت نشده
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td className="w-16">
                    {item.avatarSrc && (
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={item.avatarSrc} alt={item.title} />
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="w-48">
                    <div className="font-bold text-gray-800">{item.title}</div>
                  </td>
                  <td className="w-auto">
                    {item.subtitle && (
                      <div className="text-sm opacity-50">{item.subtitle}</div>
                    )}
                  </td>
                  {hasActions && (
                    <td className="w-20 text-end">
                      {(onEdit || onDelete) && (
                        <div className="dropdown dropdown-end text-gray-800">
                          <div
                            tabIndex={0}
                            role="button"
                            className="w-5 pr-4 pl-10 focus:outline-blue-200 focus:ring-0 focus:border-transparent"
                          >
                            <Ellipsis />
                          </div>
                          <ul
                            tabIndex={-1}
                            className="dropdown-content menu rounded-box z-10 w-30 bg-white"
                          >
                            {onEdit && (
                              <li>
                                <Button
                                  onClick={() => onEdit(item.id)}
                                  className="bg-white text-gray-800 hover:bg-blue-50"
                                >
                                  <SquarePen className="w-5" />
                                  ویرایش
                                </Button>
                              </li>
                            )}
                            {onDelete && (
                              <li>
                                <Button
                                  onClick={() => {
                                    const reason = getDeleteBlockReason?.(
                                      item.id,
                                    );
                                    if (reason) toast.error(reason);
                                    else setDeleteId(item.id);
                                  }}
                                  className="bg-white text-red-500 hover:bg-blue-50"
                                >
                                  <Trash className="w-5" />
                                  {deleteLabel}
                                </Button>
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {deleteId !== null && (
        <ConfirmModal
          message={confirmMessage}
          onConfirm={async () => {
            if (!onDelete) return;
            const ok = await onDelete(deleteId);
            setDeleteId(null);
            if (ok) toast.success(successMessage, { duration: 3000 });
          }}
          onClose={() => setDeleteId(null)}
        />
      )}
    </>
  );
}
