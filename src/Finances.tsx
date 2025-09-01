import { EditButtomIcon, DeleteButtomIcon, CreateButtonIcon } from './assets/icons'

type Finance = {
  id: number;
  user_id: number;
  valor: number;
  descricao: string;
};

type User = {
  id: number;
  nome: string;
  email: string;
  rua: string;
  numero: number;
  bairro: string;
  complemento: string;
  cidade: string;
  estado: string;
  cep: string;
  status: string;
};

export default function Finances({finances, users, createFinance, updateFinance, deleteFinance}: {finances?: Finance[], users?: User[], createFinance?: () => {}, updateFinance?: (data: any) => {}, deleteFinance?: (data: any) => {}}) {

  const create = async () => {
    createFinance && createFinance()
  }

  const update = async (data: any) => {
    updateFinance && updateFinance(data)
  }

  const drop = async (data: any) => {
    deleteFinance && deleteFinance(data)
  }

  return (
    <div className='flex flex-col items-start'>
      {users?.length ? <div className='flex flex-row bg-gray cursor-pointer mb-10' onClick={() => create()}><CreateButtonIcon />Criar Finanças</div> : <noscript />}
      <table className="min-w-full border border-gray-900">
        <thead className="bg-gray-300">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">User</th>
            <th className="px-4 py-2 border">Valor</th>
            <th className="px-4 py-2 border">Descrição</th>
            <th className="px-4 py-2 border">Editar</th>
            <th className="px-4 py-2 border">Excluir</th>
          </tr>
        </thead>
        <tbody>
          {finances?.map((finance) => (
            <tr key={finance.id}>
              <td className="px-4 py-2 border">{finance.id}</td>
              <td className="px-4 py-2 border">{users?.filter(user => user.id == finance.user_id)[0].nome}</td>
              <td className="px-4 py-2 border">{finance.valor}</td>
              <td className="px-4 py-2 border">{finance.descricao}</td>
              <td className="px-4 py-2 border">
                <div onClick={() => update(finance)} className='cursor-pointer'><EditButtomIcon /></div>
              </td>
              <td className="px-4 py-2 border">
                <div onClick={() => drop(finance)} className='cursor-pointer'><DeleteButtomIcon /></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

