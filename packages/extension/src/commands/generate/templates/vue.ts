export default ({name, componentName}: {name: string; componentName: string}) => `<template>
    <section class="${componentName}">
        <label>{{ FormOptions.fieldDefs[0].label }}<input v-model="query" type="search"></label>
        <button @click="editing = {id: nextId++, name: ''}">新建</button>
        <table>
            <thead><tr><th>{{ TableOptions.colDefs[0].label }}</th><th>操作</th></tr></thead>
            <tbody><tr v-for="row in filtered" :key="row.id">
                <td>{{ row.name }}</td>
                <td>
                    <button @click="viewing = row">查看</button>
                    <button @click="editing = row">编辑</button>
                    <button @click="rows = rows.filter(item => item.id !== row.id)">删除</button>
                </td>
            </tr></tbody>
        </table>
        <edit-modal v-if="editing" :key="editing.id" :record="editing" @save="save" @cancel="editing = null" />
        <detail-modal v-if="viewing" :record="viewing" @close="viewing = null" />
    </section>
</template>

<script>
import {FormOptions, TableOptions} from './constant/options';
import EditModal from './modal/edit-modal.vue';
import DetailModal from './modal/detail-modal.vue';

export default {
    name: '${name}',
    components: {EditModal, DetailModal},
    data() {
        return {FormOptions, TableOptions, rows: [], nextId: 1, query: '', editing: null, viewing: null};
    },
    computed: {
        filtered() { return this.rows.filter(row => row.name.includes(this.query)); }
    },
    methods: {
        save(row) {
            this.rows = this.rows.some(item => item.id === row.id)
                ? this.rows.map(item => item.id === row.id ? row : item)
                : [...this.rows, row];
            this.editing = null;
        }
    }
};
</script>
`;
