export default (name: string) => `import * as React from 'react';
import Fields from './constant';
import EditModal from './modal/edit';
import ViewModal from './modal/view';

export default function ${name}() {
    const [rows, setRows] = React.useState<{id: number; name: string}[]>([]);
    const nextId = React.useRef(1);
    const [editing, setEditing] = React.useState<{id: number; name: string} | null>(null);
    const [query, setQuery] = React.useState('');
    const [viewing, setViewing] = React.useState<string | null>(null);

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
            <label>{Fields.name.label}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <button onClick={() => setEditing({id: nextId.current++, name: ''})}>新建</button>
            <table>
                <thead><tr><th>{Fields.name.label}</th><th>操作</th></tr></thead>
                <tbody>{rows.filter(row => row.name.includes(query)).map(row => (
                    <tr key={row.id}>
                        <td>{row.name}</td>
                        <td><button onClick={() => setViewing(row.name)}>查看</button> <button onClick={() => setEditing(row)}>编辑</button></td>
                    </tr>
                ))}</tbody>
            </table>
            {editing && <EditModal key={editing.id} name={editing.name} label={Fields.name.label} onSave={save} onCancel={() => setEditing(null)} />}
            {viewing !== null && <ViewModal name={viewing} onClose={() => setViewing(null)} />}
        </section>
    );
}
`;
