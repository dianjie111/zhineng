from flask import Flask, request, send_file
from flask_cors import CORS
import pymysql
import os
import urllib.parse

app=Flask(__name__)
CORS(app)



@app.route('/api/orders',methods=['GET'])
def get_orders():
    conn = pymysql.connect(host='localhost',  # 主机名或ip地址
                           user='root',  # 用户名
                           password='asdfghjkl0',  # 密码
                           charset='utf8mb4',  # 编码格式
                           database='xiang_mu',  # 数据库名
                           port=3306)  # 端口号
    cursor = conn.cursor(pymysql.cursors.DictCursor)

    sql = 'select * from orders order by order_time desc'
    cursor.execute(sql)
    result = cursor.fetchall()

    conn.close()
    data = {
        "value": result,
    }
    return data

#添加订单
@app.route('/api/orders', methods=['POST'])
def create_order():
    conn = pymysql.connect(host='localhost',
                           user='root',
                           password='asdfghjkl0',
                           charset='utf8mb4',
                           database='xiang_mu',
                           port=3306)
    cursor = conn.cursor()
    
    try:
        order_data = request.get_json()
        sql = '''
            INSERT INTO orders (id, customer_name, product_name, order_time, delivery_address, production_quantity, product)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        '''
        cursor.execute(sql, (
            order_data['id'],
            order_data['customer_name'],
            order_data['product_name'],
            order_data['order_time'],
            order_data.get('delivery_address', ''),
            order_data.get('production_quantity', 1),
            order_data['product']
        ))
        conn.commit()
        return {'status': 'success', 'message': '订单创建成功'}
    except Exception as e:
        conn.rollback()
        return {'status': 'error', 'message': str(e)}, 500
    finally:
        conn.close()

@app.route('/api/orders/<order_id>', methods=['DELETE'])
def delete_order(order_id):
    conn = pymysql.connect(host='localhost',
                           user='root',
                           password='asdfghjkl0',
                           charset='utf8mb4',
                           database='xiang_mu',
                           port=3306)
    cursor = conn.cursor()
    
    try:
        sql = 'DELETE FROM orders WHERE id = %s'
        cursor.execute(sql, (order_id,))
        conn.commit()
        return {'status': 'success', 'message': '订单删除成功'}
    except Exception as e:
        conn.rollback()
        return {'status': 'error', 'message': str(e)}, 500
    finally:
        conn.close()

@app.route('/api/orders', methods=['DELETE'])
def delete_all_orders():
    conn = pymysql.connect(host='localhost',
                           user='root',
                           password='asdfghjkl0',
                           charset='utf8mb4',
                           database='xiang_mu',
                           port=3306)
    cursor = conn.cursor()
    
    try:
        sql = 'DELETE FROM orders'
        cursor.execute(sql)
        conn.commit()
        return {'status': 'success', 'message': '所有订单删除成功'}
    except Exception as e:
        conn.rollback()
        return {'status': 'error', 'message': str(e)}, 500
    finally:
        conn.close()

@app.route('/<path:filename>')
def pic(filename):
    return send_file(f'img2/{filename}')

@app.route('/img3/<path:filename>')
def pic_img3(filename):
    decoded = urllib.parse.unquote(filename)
    safe_path = decoded.replace('/', '\\')
    filepath = f'img3\\{safe_path}'
    print(filepath)
    return send_file(f'{filepath}')

if __name__=='__main__':
    app.run(debug=True,host='0.0.0.0',port=5002)
