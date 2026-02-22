// single selection 
// multiple selection 
import './styles.css'
import { useState } from "react"
import data from "./data"
export default function Accordian() {


    // const [selectedId, setSelectedId] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState(false);
    const [selectedIds, setSelectedIds] = useState([]);

    const handleQuestionClick = (id) => {
        if (enableMultiSelection) {
            if (selectedIds.includes(id)) {
                setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
            } else {
                setSelectedIds([...selectedIds, id]);
            }
        }
    }
    return (
        <div className="wrapper">
            <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>Enable Multi Selection </button>
            <div className="accordian">
                {data.map((item) => {
                    return (
                        <div className="item" key={item.id}>
                            <div className="question" onClick={() => handleQuestionClick(item.id)}>
                                {item.question}
                            </div>
                            {selectedIds.includes(item.id) && <div className="answer">{item.answer}</div>}
                        </div>
                    )
                })
                }
            </div>
        </div>
    )
}