import { Draggable } from "@hello-pangea/dnd";
import { RiDeleteBin6Line, RiDragMove2Fill } from "react-icons/ri";
import { FiEdit2 } from "react-icons/fi";
import { Link } from "@/app/generate/[clustrId]/page"; // Import the Link type from your page

interface LinkItemProps {
  link: Link;
  index: number;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (link: Link) => void;
}

export default function LinkItem({ link, index, onDelete, onToggle, onEdit }: LinkItemProps) {
  return (
    <Draggable draggableId={link.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="bg-gray-100 rounded-lg p-4 flex items-center gap-4 shadow-sm"
        >
          {/* Drag Handle */}
          <div {...provided.dragHandleProps} className="text-gray-500 cursor-grab">
            <RiDragMove2Fill size={20} />
          </div>

          {/* Link Details */}
          <div className="flex-grow">
            <p className="font-semibold text-gray-800">{link.title}</p>
            <p className="text-sm text-gray-500 truncate">{link.url}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button onClick={() => onEdit(link)} className="text-gray-600 hover:text-blue-600">
              <FiEdit2 size={18} />
            </button>
            <button onClick={() => onDelete(link.id)} className="text-gray-600 hover:text-red-600">
              <RiDeleteBin6Line size={18} />
            </button>
            
            {/* On/Off Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={link.isEnabled}
                onChange={() => onToggle(link.id)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
        </div>
      )}
    </Draggable>
  );
}