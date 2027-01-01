defmodule HypnoticElixirWeb.AshTypescriptRpcController do
  use HypnoticElixirWeb, :controller

  def run(conn, _params), do: AshRpc.Plug.run(conn, AshTypescript.RpcProfile)

  def validate(conn, _params), do: AshRpc.Plug.validate(conn, AshTypescript.RpcProfile)
end
