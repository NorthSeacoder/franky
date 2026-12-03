export default (name: string) => `import * as React from 'react';
import {FormOptions, TableOptions} from './constant/options';
import EditModal from './modal/edit-modal';

export default function ${name}() {
    const [rows, setRows] = React.useState<{id: number; name: string}[]>([]);
    const nextId = React.useRef(1);
    const [editing, setEditing] = React.useState<{id: number; name: string} | null>(null);
    const [query, setQuery] = React.useState('');

    function save(name: string) {
        if (!editing) return;
        const updated = {...editing, name};
        setRows(current => current.some(row => row.id === updated.id)
            ? current.map(row => row.id === updated.id ? updated : row)
            : [...current, updated]);
        setEditing(null);
    }

    return (
        <section>
            <label>{FormOptions.fieldDefs[0].label}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <button onClick={() => setEditing({id: nextId.current++, name: ''})}>新建</button>
            <table>
                <thead><tr><th>{TableOptions.colDefs[0].label}</th><th>操作</th></tr></thead>
                <tbody>{rows.filter(row => row.name.includes(query)).map(row => (
                    <tr key={row.id}>
                        <td>{row.name}</td>
                        <td><button onClick={() => setEditing(row)}>编辑</button></td>
                    </tr>
                ))}</tbody>
            </table>
            {editing && <EditModal key={editing.id} name={editing.name} label={FormOptions.fieldDefs[0].label} onSave={save} onCancel={() => setEditing(null)} />}
        </section>
    );
}
`;
